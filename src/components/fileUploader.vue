<template>
  <div>
    <van-uploader 
      :after-read="uploadFile" 
      :accept="'application/pdf,application/zip,application/x-zip-compressed,application/rar,image/*'" 
      v-model="fileListModel"
      :max-size="200 * 1024 * 1024"
      @oversize="showFailToast('文件大小不能超过 200M')"
      :max-count="5"
      multiple
      upload-icon="plus"
    />
  </div>
</template>

<script setup lang="ts">
import { ossGetToken } from '@/api/qiniu';
import { responseUnwrapper } from '@/utils/common';
import { showFailToast, type UploaderFileListItem } from 'vant';
import type { Numeric } from 'vant/lib/utils';
import { ref } from 'vue';
import * as qiniu from 'qiniu-js'
import { watch } from 'vue';

defineProps({
  fileList: {
    type: Array<UploaderFileListItem>,
    required: true
  }
})

const emits = defineEmits(['update:fileList'])
const fileListModel = ref<UploaderFileListItem[]>([])

watch(fileListModel, (newVal) => {
  emits('update:fileList', newVal)
})

const fileSubscriptionList: any[] = []

const uploadFile = (items: UploaderFileListItem | UploaderFileListItem[], detail: {
    name: Numeric;
    index: number;
  }) => {
    console.log(items);
    console.log(detail);
    
    if (items instanceof Array) {
      items.forEach(e => {
        uoploadSingleFile(e)
      })
    } else {
      uoploadSingleFile(items)
    }
}

const uoploadSingleFile = (e: UploaderFileListItem) => {
  e.status = 'uploading'
  fileSubscriptionList.push(undefined)
  ossGetToken(e.file!.name).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      const observable = qiniu.upload(e.file!, data.key, data.token)
      const fileIndex = fileListModel.value.indexOf(e)
      
      fileSubscriptionList[fileIndex] = observable.subscribe({
        next: () => { },
        error: () => {
          e.status = 'failed'
        },
        complete: (res) => {
          e.status = 'done'
          e.url = import.meta.env.VITE_APP_OSS_URL + res.key
        }
      })
    }
  })
}

</script>

<style scoped lang="less">

</style>