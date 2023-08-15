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
    ]
  }),
  getters: {
    lastPage(): string {
      console.log(this.pageHistory[this.pageHistory.length - 1]);
      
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
      }
    },
    backToLastPage() {
      this.pageHistory.pop()
    }
  },
})
