<template>
  <div>
    <van-divider>快速下签，轻松方便</van-divider>
    <van-grid :column-num="2">
      <van-grid-item v-for="(item, index) in travelItems" :key="index" :text="item.text" @click="contactDialogVisible = true">
        <van-image :src="item.image" />
        <h3>{{ item.text }}</h3>
      </van-grid-item>
    </van-grid>
    <van-popup v-model:show="contactDialogVisible" round :style="{ padding: '0px 32px 32px', top: '300px' }">
      <h2>扫码免费咨询</h2>
      <div class="justify-center">
        <van-image />
      </div>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const travelItems = ref([{
  text: '法国旅游签证',
  image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg'
}, {
  text: '欧洲申根签',
  image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'
}, {
  text: '日本签证',
  image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg'
}])

const contactDialogVisible = ref(false)

</script>

<style scoped lang="less">
</style>