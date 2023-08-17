export const businessTypeOptions = [
  { text: '作业辅导', value: 3 },
  { text: '课程辅导', value: 2 },
  { text: '留学申请', value: 1 },
  { text: '付费咨询', value: 4 },
];

export const demandStatusList = [{
  label: '竞价中',
  icon: 'paid',
}, {
  label: '待交付',
  icon: 'send-gift-o',
}, {
  label: '待确认完成',
  icon: 'passed',
}, {
  label: '待评价',
  icon: 'comment-o',
}, {
  label: '退款/售后',
  icon: 'refund-o',
}, {
  label: '超时失败',
}, {
  label: '已完成',
}]

export const badgetStrMap: {[index: string]: string} = {
  '0.00': '没有明确预算',
  '1000.00': '1000 元以内',
  '2000.00': '1001 - 2000 元',
  '3000.00': '2001 - 3000 元',
  '5000.00': '3001 - 5000 元',
  '5001.00': '5000 元以上'
}
