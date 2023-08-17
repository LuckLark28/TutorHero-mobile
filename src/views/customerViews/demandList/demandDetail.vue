<template>
  <div class="nav-page">
    <van-nav-bar
      left-text="返回"
      left-arrow
      @click-left="handleClickBack"
      class="nav-bar"
      title="需求详情"
      fixed
    />
    <div class="nav-page__content">
      <div class="demand-detail">
        <van-divider>需求描述</van-divider>
        <van-text-ellipsis
          rows="3"
          :content="currentDemandData.description"
          expand-text="展开"
          collapse-text="收起"
        />
        <van-divider>相关附件</van-divider>
        <template v-for="(image, index) in currentDemandData.fileUrls" :key="index">
          <van-image
            v-if="getFileType(image) === 'image'"
            :src="image"
            fit="cover"
            width="65"
            height="65"
          />
          <van-image
            v-else
            :src="mapFileTypeToDefaultIcon(getFileType(image))"
            fit="cover"
            width="65"
            height="65"
          />
        </template>
        <van-empty
          :image="getAssetsFile('static/empty-image.png')" 
          image-size="80" 
          description="没有其他附件" 
          v-if="currentDemandData.fileUrls.length === 0" style="padding: 0;"
        />
        <van-divider>其他信息</van-divider>
        <van-steps :active="demandSteps.indexOf(currentDemandData.status!)" active-icon="fire-o" finish-icon="checked">
          <van-step>发布需求</van-step>
          <van-step>Tutor 竞价中</van-step>
          <van-step>等待交付</van-step>
          <van-step>交付完成</van-step>
        </van-steps>
        <van-cell-group>
          <van-cell title="业务类型" :value="currentDemandData.businessType" />
          <van-cell title="专业方向" :value="currentDemandData.ability.chineseName" />
          <van-cell title="预算" :value="badgetStrMap[currentDemandData.budget]" />
          <van-cell title="Deadline" :value="currentDemandData.deadline !== '0' ? tsToStr(currentDemandData.deadline) : '没有明确时间'" />
        </van-cell-group>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouterStore } from '@/stores/routerStore';
import { useDemandManageStore } from '@/stores/demandStore';
import { storeToRefs } from 'pinia';
import { getAssetsFile, getFileType, mapFileTypeToDefaultIcon } from '@/utils/file';
import { demandGetDemand } from '@/api';
import { responseUnwrapper } from '@/utils/common';
import { badgetStrMap } from '@/constants/demand'
import { tsToStr } from '@/utils/timeUtils';

const demandManageStore = useDemandManageStore()
const { currentDemandData } = storeToRefs(demandManageStore)

const demandSteps = ['发布需求', 'Tutor 竞价中', '等待交付', '交付完成']

const routerStore = useRouterStore()
if (routerStore.params['demandId']) {
  demandGetDemand(routerStore.params['demandId']).then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      currentDemandData.value = data
    }
  })
}
const handleClickBack = () => {
  routerStore.backToLastPage()
}

</script>

<style scoped lang="less">
.demand-detail {
  width: 90vw;
  margin: 0 auto;
  background-color: white;
  padding: 1vw 3vw 3vw;
  border-radius: 15px;
  margin-top: 10px;
  p {
    margin: 0;
  }
}
</style>