<template>
  <div class="tutor-card">
    <van-row gutter="10">
      <van-col :span="6">
        <van-image :src="tutor.avatar" radius="20" />
      </van-col>
      <van-col :span="18">
        <h2 class="nickname">{{ tutor.nickname }}</h2>
        <p class="education">
          哈佛大学 - 硕士
          <van-tag plain type="warning">已认证</van-tag>
        </p>
        <p class="good-at">
          擅长: <van-tag plain type="primary">计算机</van-tag>
        </p>
        <!-- <van-tag type="primary">119个人想要～</van-tag> -->
      </van-col>
      <!-- <van-col :span="1">
        <h3 style="margin: 0;">{{ 1 }}</h3>
      </van-col> -->
    </van-row>
    <van-divider style="margin: 8px 0;" />
    <van-text-ellipsis
      style="margin: 0 10px;"
      rows="3"
      :content="tutor.biography"
    />
  </div>
</template>

<script setup lang="ts">
import type { Tutor } from '@/model/user';
import type { PropType } from 'vue';

defineProps({
  tutor: {
    type: Object as PropType<Tutor>,
    required: true
  }
})

</script>

<style scoped lang="less">
.tutor-card {
  margin: 20px;
  padding: 15px 10px 15px 15px;
  box-shadow: 1px 1px 10px #ccc;
  border-radius: 20px;
  .nickname {
    margin: 0;
    font-weight: 600;
    font-size: 18px;
  }
  .education, .good-at {
    margin: 0;
    font-size: 16px;
    margin-top: 5px;
    // color: #999;
  }
}
// .van-tag {
//   border-radius: 10px;
//   padding: 0px 5px;
// }

</style>