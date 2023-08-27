<template>
  <div>
    <div class="promotion-statistics">
      <div>
        <span style="font-size: 30px;">{{ application.offerCount }}</span> 个
        <p>累计 offer 数量</p>
      </div>
      <div>
        <span style="font-size: 30px;">{{  application.offerInProgress }}</span> 个
        <p>24fall 申请中</p>
      </div>
    </div>
    <van-divider>硕士申请全包</van-divider>
    <van-cell-group inset>
      <van-cell title="5 个项目" value="12800 元" />
      <van-cell title="额外加申" value="2000 元 / 个" />
    </van-cell-group>
    <van-divider>硕士 DIY 单项服务</van-divider>
    <van-cell-group inset>
      <van-cell title="文书评估（语音约1小时）" value="300 元 / 次" />
      <van-cell title="原创文书" value="3000 元 / 篇" />
      <van-cell title="学术简历（CV）" value="800 元 / 篇" />
      <van-cell title="推荐信（RL）" value="800 元 / 篇" />
    </van-cell-group>

    <van-divider>选择我们的最大理由</van-divider>
    <p>硕士申请<span style="font-weight: bold; color: red;">最重要的就是文书</span>，而我们做文书起家。</p>
    <p>文书绝对定制化，文书老师一定先跟你做<span style="font-weight: bold; color: red;">头脑风暴</span>，深度挖掘你自己，然后才打造属于你自己的文书。</p>
    <van-divider>截图扫码 免费咨询</van-divider>
    <div class="justify-center">
      <van-image src="https://oss.tutorhero.top/static/qr_code/TutorHero%20%E7%A1%95%E5%A3%AB%E7%94%B3%E8%AF%B7.png" width="70vw" />
    </div>
    <p></p>
  </div>
</template>

<script setup lang="ts">
import { useGlobalStaticStore } from '@/stores/globalStaticConfig';
import { storeToRefs } from 'pinia';

const globalStaticStore = useGlobalStaticStore()
const { application } = storeToRefs(globalStaticStore)

</script>

<style scoped lang="less">
.promotion-statistics {
  margin-top: 20px;
  display: flex;
  justify-content: space-around;
  text-align: center;
  font-size: 18px;
  p {
    margin: 5px 0 0;
  }
}
</style>