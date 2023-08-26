<template>
  <div>
    <!-- <van-notice-bar text="对于交付有问题？"></van-notice-bar> -->
    <van-pull-refresh v-model="refreshing" @refresh="onLoad">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        @load="onLoad"
      >
        <div class="delivery-card" v-for="(delivery,index) in deliveryList" :key="index">
          <p>{{ delivery.content }}</p>
          <van-divider>相关附件</van-divider>
          <template v-for="(attachment, index) in delivery.attachments" :key="index">
            <van-image
              v-if="getFileType(attachment) === 'image'"
              :src="attachment"
              fit="cover"
              width="65"
              height="65"
              @click="showImagePreview(delivery.attachments!)"
            />
            <van-image
              v-else
              :src="mapFileTypeToDefaultIcon(mapFileNameToMimeType(attachment))"
              fit="cover"
              width="65"
              height="65"
              @click="newWindowTo(attachment)"
            />
            <p>{{ fileNameEllipsis(attachment.split('/')[attachment.split('/').length - 1], 3) }}</p>
          </template>
          <van-empty
            :image="getAssetsFile('static/empty-image.png')" 
            image-size="80" 
            description="没有其他附件" 
            v-if="delivery.attachments === undefined || delivery.attachments.length === 0" style="padding: 0;"
          />
          <p style="text-align: right; color: var(--el-text-color-secondary);">
            {{ tsToFamiliarStr(delivery.timeCreated!, true) }}
            <van-tag type="primary">{{ activityList.length - index }}</van-tag>
          </p>
        </div>
      </van-list>
    </van-pull-refresh>
    <van-empty v-if="activityList.length === 0" description="暂无交付" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { OrderActivity } from '@/model';
import { tsToFamiliarStr } from '@/utils/timeUtils';
import { getAssetsFile, getFileType, mapFileTypeToDefaultIcon } from '@/utils/file';
import { activityGetActivities } from '@/api'
import { fileNameEllipsis, responseUnwrapper, newWindowTo} from '@/utils/common';
import { useDemandManageStore } from '@/stores/demandStore';
import { mapFileNameToMimeType } from '@/utils/file';
import { showImagePreview } from 'vant';
import { computed } from 'vue';
import { ActivityType } from '@/constants/activity';

const demandManageStore = useDemandManageStore()

const finished = ref(false)
const loading = ref(false)
const refreshing = ref(false)

const activityList = ref<OrderActivity[]>([])

const deliveryList = computed(() => {
  return activityList.value.filter(activity => activity.type === ActivityType.DELIVERY)
})

const onLoad = () => {
  if (demandManageStore.currentDemandData.orderId) {
    activityGetActivities(demandManageStore.currentDemandData.orderId).then(res => {
      console.log(res);
      const data = responseUnwrapper(res)
      if (data) {
        activityList.value = data
        refreshing.value = false
        loading.value = false
        finished.value = true
      }
    })
  }
}

</script>

<style scoped lang="less">
// .data-panel {
//   width: 90vw;
//   margin: 0 auto;
//   .van-notice-bar {
//     margin: 10px 0;
//   }
// }
.delivery-card {
  background-color: white;
  padding: 20px;
  border-radius: 20px;
  box-shadow: 1px 1px 2px 1px #ccc;
  margin: 0 10px 10px;
  p {
    margin: 0;
  }
}
</style>