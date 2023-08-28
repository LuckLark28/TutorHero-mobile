<template>
  <div class="nav-page" style="overflow: scroll;" v-touch:swipe.right="routerStore.backToLastPage" v-on:touchmove.stop>
    <van-nav-bar
      left-text="返回"
      left-arrow
      @click-left="routerStore.backToLastPage"
      class="nav-bar"
      title="发布需求"
      fixed
    />
    <div class="nav-page__content">
      <van-form scroll-to-error show-error @submit="handlePublishDemand">
        <van-cell-group inset title="需求信息">
          <van-field 
            size="large"
            is-link
            readonly
            label="需求类型" 
            name="businessType" 
            placeholder="请选择需求类型"
            @click="showBusinessTypePicker = true"
            v-model="selectedBusinessTypeStr"
            :rules="[{ required: true, message: '请填写需求类型～' }]"
            required
          />
          <van-field
            v-model="form.description"
            label="需求描述"
            label-align="top"
            rows="2"
            autosize
            type="textarea"
            maxlength="500"
            placeholder="请详细描述一下你的需求"
            show-word-limit
            size="large"
            :rules="[{ required: true, message: '请填写需求描述～' }]"
            required
          />
          <van-field name="uploader" label="文件上传" size="large" label-align="top">
            <template #input>
              <fileUploader v-model:file-list="form.fileList" />
            </template>
          </van-field>
        </van-cell-group>
        <van-cell-group inset title="专业信息(完善的信息可以加速匹配噢～)">
          <van-field 
            size="large"
            is-link
            readonly
            label="专业方向" 
            name="courseCategoryId" 
            v-model="courseCategoryStr"
            placeholder="请选择专业方向"
            @click="showCourseCategoryPicker = true"
            :rules="[{ required: true, message: '请填写专业方向～' }]"
            required
          />
          <van-field 
            size="large"
            is-link
            readonly
            label="就读院校" 
            name="universityId" 
            placeholder="请选择您就读的院校"
            @click="showUniversityPicker = true"
            v-model="selectedUniversityName"
          />
          <van-field 
            size="large"
            label="课程编号" 
            name="courseCode" 
            placeholder="请填写课程编号"
            v-model="form.courseCode"
          />
        </van-cell-group>
        <van-cell-group inset title="预算 & 预期交付时间">
          <van-field
            size="large"
            is-link
            readonly
            label="预算"
            name="budget"
            placeholder="请选择您的预算情况"
            @click="showBudgetPicker = true"
            v-model="selectedBudgetStr"
            :rules="[{ required: true, message: '请选择预算噢～' }]"
            required
          />
          <van-field
            size="large"
            is-link
            readonly
            label="交付时间"
            name="deadline"
            placeholder="请选择交付时间"
            @click="showDeadlinePicker = true"
            v-model="selectedDatetimeStr"
            :rules="[{ required: true, message: '请选择交付时间噢～' }]"
            required
          />
        </van-cell-group>
        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit">
            发布需求
          </van-button>
        </div>
      </van-form>
    </div>
    <van-popup v-model:show="showBusinessTypePicker" position="bottom">
      <van-picker
        :columns="businessTypeOptions"
        @confirm="onConfirmBusinessType"
        @cancel="showBusinessTypePicker = false"
      />
    </van-popup>
    <van-popup v-model:show="showCourseCategoryPicker" position="bottom">
      <van-picker
        :columns="courseCategoryTree"
        @confirm="onConfirmCourseCategoery"
        @cancel="showCourseCategoryPicker = false"
      />
    </van-popup>
    <van-popup v-model:show="showUniversityPicker" position="bottom">
      <van-search v-model="universitySearchQuery" placeholder="请输入院校名称" @update:model-value="queryUniversityList" />
      <van-picker
        :columns="universityOptions"
        @confirm="onConfirmUniversity"
        @cancel="showUniversityPicker = false"
        :loading="universityLoading"
      />
    </van-popup>
    <van-popup v-model:show="showBudgetPicker" position="bottom">
      <van-picker
        :columns="budgetOptions"
        @confirm="onConfirmBudget"
        @cancel="showBudgetPicker = false"
      />
    </van-popup>
    <van-popup v-model:show="showDeadlinePicker" position="bottom">
      <van-picker-group
        title="最晚交付时间(Deadline)"
        :tabs="hasDeadline[0] === 1 ? ['收否有 DDL？', '选择日期', '选择时间'] : ['收否有 DDL？']"
        next-step-text="下一步"
        @confirm="onConfirmDeadline"
        @cancel="showDeadlinePicker = false"
      >
        <van-picker
          :columns="[{
            text: '有明确 DDL',
            value: 1
          }, {
            text: '没有明确 DDL',
            value: 0
          }]"
          v-model="hasDeadline"
        />
        <van-date-picker
          v-model="form.deadlineDate"
          :min-date="new Date()"
          v-if="hasDeadline[0] === 1"
        />
        <van-time-picker v-model="form.deadlineTime" v-if="hasDeadline[0] === 1" />
      </van-picker-group>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouterStore } from '@/stores/routerStore';
import { businessTypeOptions } from '@/constants/demand'
import { universityGetAllUniversityList, universityGetAllCourseCategories } from '@/api'
import type { CourseCategory } from '@/model';
import { responseUnwrapper } from '@/utils/common';
import { type PickerOption } from 'vant';
import fileUploader from '@/components/fileUploader.vue';
import { usePublishDemandStore } from '@/stores/publishDemandStore';
import { storeToRefs } from 'pinia';

const routerStore = useRouterStore()
const publishDemandStore = usePublishDemandStore()
const { form, hasDeadline } = storeToRefs(publishDemandStore)


interface OnConfirmParam {
  selectedValues: any[]
  selectedOptions: {
    text: string
    value: number | string
  }[]
  selectedIndexes: number[]
}

// ===== BusinessType =====
const selectedBusinessTypeStr = ref('')
const showBusinessTypePicker = ref(false)
const onConfirmBusinessType = ({ selectedOptions }: OnConfirmParam) => {
  form.value.businessType = selectedOptions[0].text
  selectedBusinessTypeStr.value = selectedOptions[0].text
  showBusinessTypePicker.value = false;
}

// ==== university =====
const showUniversityPicker = ref(false)
const universitySearchQuery = ref('')
const selectedUniversityName = ref('')
const universityOptions = ref<{
  text: string
  value: string
}[]>([])
const universityLoading = ref(false)
const queryUniversityList = () => {
  universityLoading.value = true
  universityGetAllUniversityList(universitySearchQuery.value).then((res) => {
    const tmp = responseUnwrapper(res) ?? []
    universityOptions.value = tmp.map(e => {
      return {
        text: e.chineseName,
        value: e.id
      }
    })
    universityLoading.value = false
  })
}
const onConfirmUniversity = ({ selectedValues, selectedOptions }: OnConfirmParam) => {
  form.value.universityId = selectedValues[0]
  selectedUniversityName.value = selectedOptions[0].text
  showUniversityPicker.value = false;
}
queryUniversityList()

// ===== course category ======
const courseCategoryTree = ref<PickerOption[]>([])
const courseCategoryStr = ref('')
const showCourseCategoryPicker = ref(false)
const structCourseCatgeoryTree = (data: CourseCategory[]): PickerOption[] | undefined => {
  if (data.length === 0) return undefined
  return data.map(e => {
    return {
      text: e.chineseName,
      value: e.id,
      children: structCourseCatgeoryTree(e.children)
    }
  })
}
universityGetAllCourseCategories().then((res) => {
  const data = responseUnwrapper(res)
  if (data && data.length > 0) {
    courseCategoryTree.value = structCourseCatgeoryTree(data)!
    console.log(courseCategoryTree.value);
  }
})
const onConfirmCourseCategoery = ({ selectedValues, selectedOptions }: OnConfirmParam) => {
  form.value.courseCategoryId = selectedValues[1]
  courseCategoryStr.value = `${selectedOptions[0].text} / ${selectedOptions[1].text}`
  showCourseCategoryPicker.value = false;
}

// ===== budget ======
const showBudgetPicker = ref(false)
const selectedBudgetStr = ref('')
const budgetOptions = [{
  text: '没有明确预算',
  value: 0
}, {
  text: '1000 元以内',
  value: 1000
}, {
  text: '1001 - 2000 元',
  value: 2000
}, {
  text: '2001 - 3000 元',
  value: 3000
}, {
  text: '3001 - 5000 元',
  value: 3000
}, {
  text: '5000 元以上',
  value: 3000
}]
const onConfirmBudget = ({ selectedValues, selectedOptions }: OnConfirmParam) => {
  form.value.budget = selectedValues[0]
  selectedBudgetStr.value = selectedOptions[0].text
  showBudgetPicker.value = false
}

// ===== deadline =====
const showDeadlinePicker = ref(false)
const selectedDatetimeStr = ref('')
const onConfirmDeadline = () => {
  if (hasDeadline.value[0] === 1) {
    selectedDatetimeStr.value = `${form.value.deadlineDate.join('-')} ${form.value.deadlineTime.join(':')}`
  } else {
    selectedDatetimeStr.value = '没有明确 DDL'
  }
  showDeadlinePicker.value = false
}

const handlePublishDemand = () => {
  publishDemandStore.publishDemand().then(() => {
    routerStore.backToLastPage()
  })
}

</script>

<style scoped lang="less">

</style>