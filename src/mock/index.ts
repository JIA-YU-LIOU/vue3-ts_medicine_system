import Mock from 'mockjs'

export default [
  {
    url: '/patient/message/sys/list',
    method: 'get',
    timeout: 500,
    response: () => {
      const data = []
      for (let i = 0; i < 10; i++) {
        data.push(
          Mock.mock({
            id: '@id',
            avatar: '@image(100x100)',
            title: '@ctitle(3, 10)',
            content: '@ctitle(10, 20)',
            createTime: '@datetime()',
            status: '@integer(0, 1)',
            type: '@integer(1, 3)'
          })
        )
      }
      return {
        code: 10000,
        message: '模擬數據成功',
        data
      }
    }
  }
]
