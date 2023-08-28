import { defineStore } from 'pinia'

export const useRouterStore = defineStore('router', {
  state: () => ({
    showTabBar: true,
    tabPage: 'home',
    pageHistory: <string[]>[],
    loginRequired: [
      'conversationList',
      'profile',
      'postDemand',
    ],
    params: <{[index: string]: string}>{}
  }),
  getters: {
    lastPage(): string {
      return this.pageHistory[this.pageHistory.length - 1]
    },
  },
  actions: {
    loadRoute(params: {[index: string]: string}) {
      if (params['tabPage']) {
        this.tabPage = params['tabPage']
      }
      if (params['historyPage']) {
        this.pageHistory.push(params['historyPage'])
        this.params = params
      }
    },
    backToLastPage() {
      console.log('========');
      
      this.pageHistory.pop()
    }
  },
})
