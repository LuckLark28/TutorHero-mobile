<template>
  <div class="nav-page">
    <van-nav-bar
      left-text="返回"
      left-arrow
      title="交付评分"
      @click-left="routerStore.backToLastPage"
      class="nav-bar"
      fixed
    />
    <div class="nav-page__content">
      <div class="wrapper" v-if="rateList.length > 0">
        <van-form v-for="rate in rateList" :key="rate.id">
          <van-field name="rate" label="总体评价" size="large" :rules="[{ validator: rateValidator, message: '请填写总体评价' }]">
            <template #input>
              <van-rate
                :model-value="rate.score"
                :size="25"
                color="#ffd21e"
                void-icon="star"
                void-color="#eee"
                allow-half
                disabled
              />
            </template>
          </van-field>
          <div v-if="orderGeneralRate > 0">
            <van-field name="rate" label="解决需求" size="large" :rules="[{ validator: rateValidator, message: '请打分是否为您解决了需求' }]">
              <template #input>
                <van-rate
                  :model-value="rate.breakdownScore[0]"
                  :size="25"
                  color="#ffd21e"
                  void-icon="star"
                  void-color="#eee"
                  allow-half
                  disabled
                />
              </template>
            </van-field>
            <van-field name="rate" label="沟通顺畅" size="large" :rules="[{ validator: rateValidator, message: '请打分沟通是否顺畅' }]">
              <template #input>
                <van-rate
                  :model-value="rate.breakdownScore[2]"
                  :size="25"
                  color="#ffd21e"
                  void-icon="star"
                  void-color="#eee"
                  allow-half
                  disabled
                />
              </template>
            </van-field>
            <van-field 
              name="rateContent" 
              label="评价内容" 
              type="textarea" 
              v-model="rateContent" 
              rows="3"
              maxlength="50"
              placeholder="请输入评价内容"
              show-word-limit
              autosize
              size="large"
              disabled
            />
          </div>
        </van-form>
      </div>
      <div class="wrapper">
        <h3>您对 tutor 满意吗？</h3>
        <van-form @submit="onRateSubmit" :disabled="rateList.length > 0">
          <van-field name="rate" label="总体评价" size="large" :rules="[{ validator: rateValidator, message: '请填写总体评价' }]">
            <template #input>
              <van-rate
                v-model="orderGeneralRate"
                :size="25"
                color="#ffd21e"
                void-icon="star"
                void-color="#eee"
                allow-half
              />
            </template>
          </van-field>
          <div v-if="orderGeneralRate > 0">
            <van-field name="rate" label="解决需求" size="large" :rules="[{ validator: rateValidator, message: '请打分是否为您解决了需求' }]">
              <template #input>
                <van-rate
                  v-model="breakdown1"
                  :size="25"
                  color="#ffd21e"
                  void-icon="star"
                  void-color="#eee"
                  allow-half
                />
              </template>
            </van-field>
            <van-field name="rate" label="沟通顺畅" size="large" :rules="[{ validator: rateValidator, message: '请打分沟通是否顺畅' }]">
              <template #input>
                <van-rate
                  v-model="breakdown3"
                  :size="25"
                  color="#ffd21e"
                  void-icon="star"
                  void-color="#eee"
                  allow-half
                />
              </template>
            </van-field>
            <van-field 
              name="rateContent" 
              label="评价内容" 
              type="textarea" 
              v-model="rateContent" 
              rows="3"
              maxlength="50"
              placeholder="请输入评价内容"
              show-word-limit
              autosize
              size="large"
            />
          </div>
          <div style="margin: 16px;" v-if="rateList.length === 0">
            <van-button round block type="primary" native-type="submit">
              提交评价
            </van-button>
          </div>
        </van-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouterStore } from '@/stores/routerStore';
import type { OrderRateDTO } from '@/api/order/dto';
import { useDemandManageStore } from '@/stores/demandStore';
import { rateCreateNewRate, rateGetRateByOrderId } from '@/api';
import { responseUnwrapper } from '@/utils/common';
import { showSuccessToast } from 'vant';
import type { OrderRate } from '@/model';

const demandManageStore = useDemandManageStore()
const routerStore = useRouterStore()

const orderGeneralRate = ref(0)
const rateContent = ref('')
const breakdown1 = ref(0)
const breakdown3 = ref(0)

// 给我写一个正则，要求 1、2、3、4、5
// 
const rateValidator = (val: number) => [1, 2, 3, 4, 5].includes(val);

const order = demandManageStore.currentDemandOrder

const onRateSubmit = () => {
  const payload: OrderRateDTO = {
    orderId: order!.id,
    content: rateContent.value,
    score: orderGeneralRate.value,
    breakdownScore: [breakdown1.value, 0, breakdown3.value],
  }
  rateCreateNewRate(payload).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      showSuccessToast('感谢您的宝贵评价～')
      // 这个判断是考虑 追评 的情况
      demandManageStore.loadDemandCount()
    }
  })
}


const rateList = ref<OrderRate[]>([])
const loadOrderRate = () => {
  rateGetRateByOrderId(order!.id).then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      rateList.value = data
      // orderGeneralRate.value = data[0].score
      // rateContent.value = data.content
      // breakdown1.value = data.breakdownScore[0]
      // breakdown3.value = data.breakdownScore[2]
    }
  })
}
loadOrderRate()

</script>

<style scoped lang="less">
.wrapper {
  width: 90vw;
  margin: 0 auto;
  background-color: white;
  border-radius: 20px;
  padding: 10px;
  margin-top: 10px;
  h3 {
    padding-left: 10px;
    margin: 10px;
  }
}
</style>