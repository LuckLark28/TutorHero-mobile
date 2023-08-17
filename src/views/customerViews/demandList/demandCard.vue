<template>
  <div class="wrapper">
    <van-row justify="center">
      <van-col :span="4">
        <van-tag class="demand-tag" plain type="primary">{{ demand.businessType }}</van-tag>
        <!-- <van-image fit="cover" :src="demand.fileUrls.length > 0 ? demand.fileUrls[0] : ''" radius="10" width="80" height="80" /> -->
        <van-image
          v-if="getFileType(demand.fileUrls.length > 0 ? demand.fileUrls[0] : '') === 'image'"
          :src="demand.fileUrls.length > 0 ? demand.fileUrls[0] : ''"
          fit="cover"
          width="60"
          height="60"
        />
        <van-image
          v-else
          :src="mapFileTypeToDefaultIcon(getFileType(demand.fileUrls[0] || ''))"
          fit="cover"
          width="70"
          height="70"
        />
      </van-col>
      <van-col :span="13" :offset="1">
        <van-text-ellipsis style="font-size: 14px; color: var(--el-text-color-primary);" :content="demand.description" rows="2" />
        <van-tag type="primary">{{ demand.ability.chineseName }}</van-tag>
        <van-tag type="warning" style="margin-left: 4px;" v-if="demand.deadline !== '0'">{{ tsToStr(demand.deadline) }}</van-tag>
        <van-tag style="margin-left: 4px;" v-else>没有交付日期</van-tag>
      </van-col>
      <van-col :span="4" :offset="2">
        <p>
          <span style="font-size: 22px;">3</span><span style="font-size: 14px;"> 人报价</span>
        </p>
      </van-col>
    </van-row>
    <div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type { Demand } from '@/model';
import { getFileType } from '@/utils/file';
import { mapFileTypeToDefaultIcon } from '@/utils/file';
import { tsToStr } from '@/utils/timeUtils';
import type { PropType } from 'vue';
import { ref } from 'vue';

const props = defineProps({
  demand: {
    type: Object as PropType<Demand>,
    required: true
  }
})

</script>

<style scoped lang="less">
.wrapper {
  padding: 10px;
  // border: 1px solid #eee;
  margin-bottom: 10px;
  position: relative;
  .demand-tag {
    position: absolute; top: 20px; z-index: 10;
  }
}
</style>