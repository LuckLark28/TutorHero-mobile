<template>
  <div>
    <div class="promotion-statistics">
      <div>
        <span style="font-size: 30px;">{{ jobCount }}</span>个
        <p>在招岗位</p>
      </div>
    </div>
    <van-divider>可以获得什么结果？</van-divider>
    <ul style="line-height: 24px;">
      <li>1. 真实企业级项目经验，导师一对一带教实习项目</li>
      <li>2. 高质量项目报告及产出文件</li>
      <li>3. 走人事，有推荐信，支持背调</li>
    </ul>
    <van-divider>什么样的同学适合？</van-divider>
    <ul style="line-height: 24px;">
      <li>1. 需要做硕士申请的<span style="color: red;">软背景提升</span>（付费实习/科研）</li>
      <li>2. 想要<span style="color: red;">海外当地就业</span>的求职规划，面试指导</li>
      <li>3. 想要去<span style="color: red;">高竞争高净值的岗位</span>，比如 IT计算机、金融、咨询等行业</li>
      <li>4. 对于怎么找实习，公司的要求到底是什么不了解，想要快速提升的同学</li>
    </ul>
    <van-divider>须知</van-divider>
    <p style="color: red;">服务是会收费的，但是绝对结果导向，否则无理由全额退，合同担保！</p>
    <p style="color: red;">我们秉持把好的服务给到付费的同学，避免被白嫖内耗，咨询请做好心理准备！</p>
    <van-divider>截图扫码 立即咨询</van-divider>
    <div class="justify-center">
      <van-image src="https://oss.tutorhero.top/static/qr_code/TutorHero%20%E6%A0%A1%E6%8B%9B%E5%AE%9E%E4%B9%A0.png" width="70vw" />
    </div>
    <p></p>
  </div>
</template>

<script setup lang="ts">
import { useGlobalStaticStore } from '@/stores/globalStaticConfig';
import { storeToRefs } from 'pinia';

const globalStaticStore = useGlobalStaticStore()
const { jobCount } = storeToRefs(globalStaticStore)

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