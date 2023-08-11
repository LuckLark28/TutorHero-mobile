import { defineStore } from 'pinia'
import type { Tutor, TutorEducation, TutorStatisticsInfo } from '@/model/user'
import type { Case } from '@/model/university'
import { getAssetsFile } from '@/utils/file'

export const useTutorProfileStore = defineStore('tutorProfile', {
  state: () => ({
    tutor: <Tutor>{
      id: '',
        nickname: '擅长计算机的小王',
        avatar: getAssetsFile('static/title-icon.jpg'),
        gender: '男',
        biography: `欢迎参观个人网站：boyouchen.github.io

教育背景：UMich- Rackham PhD student in 工业系统工程
UCL- Bartlett School of Planning- MSc in 交通城市规划，全论文presentation考核导向课程Award: Distinction

擅长：RP辅导，文书撰写，学生潜力挖掘，熟悉英美港（及国内部分合办如HKUST(GZ)）硕博申请录取流程，爱聊天，认真负责。`,
        level: '铜牌',
        timeCreated: '1685300146351452162'
    },
    educations: <TutorEducation[]>[{
      id: '',
      universityBasicInfo: {
        id: 'string',
        chineseName: '哈佛大学',
        englishName: 'Harvard University',
        abbreviation: 'Harvard'
      },
      degree: 1,
      major: '计算机',
      verified: 0,
    }],
    statistics: <TutorStatisticsInfo>{
      rateCount: 5,
      averageRate: 4.9,
      wants: 7,
      collect: 81,
    },
    cases: <Case[]>[{
      id: '',
      orderId: '',
      description: '案例测试1案例测试1案例测试1案例测试1案例测试1案例测试1',
      tutorId: 'string',
      businessType: 1,

      universityBasicInfo: {
        id: 'string',
        chineseName: '哈佛大学',
        englishName: 'Harvard University',
        abbreviation: 'Harvard'
      },
      courseCategory: {
        id: '1',
        chineseName: '数学',
        englishName: 'Math',
        description: '数学',
        level: 1,
        parentId: '0',
        children: [],
      },
      lot: 'string',
      status: '',
      files: [getAssetsFile('static/title-icon.jpg'), getAssetsFile('static/buyer.svg')]
    }, {
      id: '',
      orderId: '',
      description: '案例测试1案例测试1案例测试1案例测试1案例测试1案例测试1',
      tutorId: 'string',
      businessType: 1,

      universityBasicInfo: {
        id: 'string',
        chineseName: '哈佛大学',
        englishName: 'Harvard University',
        abbreviation: 'Harvard'
      },
      courseCategory: {
        id: '1',
        chineseName: '数学',
        englishName: 'Math',
        description: '数学',
        level: 1,
        parentId: '0',
        children: [],
      },

      lot: 'string',
      status: '',
      files: [getAssetsFile('static/seller.svg')]
    }, {
      id: '',
      orderId: '',
      description: '案例测试1案例测试1案例测试1案例测试1案例测试1案例测试1',
      tutorId: 'string',
      businessType: 1,

      universityBasicInfo: {
        id: 'string',
        chineseName: '哈佛大学',
        englishName: 'Harvard University',
        abbreviation: 'Harvard'
      },
      courseCategory: {
        id: '1',
        chineseName: '数学',
        englishName: 'Math',
        description: '数学',
        level: 1,
        parentId: '0',
        children: [],
      },

      lot: 'string',
      status: '',
      files: [getAssetsFile('static/buyer.svg')]
    }],
    rates: <any[]>[],
    isCollected: false,
  }),
  getters: {
  },
  actions: {
    setTutorProfile(tutor: Tutor) {
      this.tutor = tutor
    }
  },
})
