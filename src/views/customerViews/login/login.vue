<template>
  <div class="nav-page" @touchmove.prevent>
    <van-nav-bar
      left-arrow
      title="注册/登录"
      @click-left="handleClickBack"
      class="nav-bar"
    />
    <div class="title">
      <h1>欢迎来到 TutorHero！</h1>
      <p style="color: gray;">未注册的邮箱将自动创建账号</p>
    </div>
    <div class="justify-evenly">
      <div class="role-card" :class="{'role-card__selected': role === 'student'}" @click="role = 'student'">
        <van-image :src="getAssetsFile('static/buyer.svg')" width="80px" />
        <h3>留学生/买方</h3>
      </div>
      <div class="role-card" :class="{'role-card__selected': role === 'tutor'}" @click="role = 'tutor'">
        <van-image :src="getAssetsFile('static/seller.svg')" width="100px" />
        <h3 class="role-card__title">Tutor/卖方</h3>
      </div>
    </div>
    <div style="margin-top: 40px;">
      <van-form @submit="onSubmit">
        <van-cell-group inset>
          <van-field
            size="large"
            v-model="email"
            name="邮箱"
            label="邮箱"
            placeholder="请输入邮箱"
            :rules="[{ required: true, pattern: emailPattern,  message: '请填写邮箱，格式要正确噢～' }]"
          />
          <van-row>
            <van-col :span="16">
              <van-field
                size="large"
                v-model="verifyCode"
                name="密码"
                label="验证码"
                type="digit"
                placeholder="验证码"
                :rules="[{ required: true, message: '请填写验证码' }]"
              />
            </van-col>
            <van-col :span="8">
              <van-button :disabled="countDown > 0" style="margin-top: 5px; height: 35px; width: 120px;" type="primary" @click="sendCode">
                {{ countDown == 0 ? '发送验证码' : countDown }}
              </van-button>
            </van-col>
          </van-row>
        </van-cell-group>
        <div style="margin: 32px 16px 16px;">
          <van-button round block type="primary" native-type="submit">
            登录/注册
          </van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { getAssetsFile } from '@/utils/file'
import { responseUnwrapper } from '@/utils/common'
import { useLoginStore } from '@/stores/loginStore';
import { showFailToast, showSuccessToast } from 'vant';
import { useRouterStore } from '@/stores/routerStore';
import { sendVerificationCode } from '@/api/user/auth';
import { SystemTypeEnum } from '@/constants/user'
import { userGetInvited } from '@/api'

const loginStore = useLoginStore()
const routerStore = useRouterStore()
const handleClickBack = () => {
  loginStore.loginPageVisible = false
  routerStore.pageHistory.pop()
}

const role = ref('student')
const email = ref(localStorage.getItem('email') || '')
const verifyCode = ref('')
const countDown = ref(0)
const emailPattern = /\w+@\w+(\.\w+)+/

const countDownMethod = () => {
  setTimeout(() => {
    if (countDown.value > 0) {
      countDown.value--
      countDownMethod()
    }
  }, 1000)
}

const sendCode = () => {
  if (emailPattern.test(email.value)) {
    localStorage.setItem('email', email.value)
    countDown.value = 60
    countDownMethod()
    sendVerificationCode({
      email: email.value,
      sysType: SystemTypeEnum.APP
    })
      .then((res) => {
        const successMessage = responseUnwrapper(res)
        if (successMessage) {
          showSuccessToast('验证码发送成功！')
        }
      })
      .catch((err) => {
        console.log(err)
        showFailToast('验证码发送失败！')
      })
  } else {
    showFailToast('邮箱格式不正确！');
  }
}

const onSubmit = () => {
  loginStore
    .accountLoginAction({
      email: email.value,
      verificationCode: verifyCode.value,
      sysType: SystemTypeEnum.APP
    })
    .then(() => {
      const invitationCode = localStorage.getItem('inv')
      if (invitationCode) {
        userGetInvited(invitationCode)
      }
      handleClickBack()
    })
    .catch((err) => {
      console.log(err)
      showFailToast('登录失败，请重试！')
    })
}

</script>

<style scoped lang="less">
.title {
  text-align: center;
  margin: 50px 0 30px;
}
.role-card {
  border: 1px solid black;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  h3 {
    margin: 10px 0 0;
  }
}
.role-card__selected {
  background-color: var(--el-color-primary-light-7);
}

:deep(.van-icon-arrow-left) {
  font-size: 20px;
}

:deep(.van-nav-bar__text) {
  font-size: 16px;
}
</style>