import { setActivePinia, createPinia } from 'pinia'
import { useTripInfoStore } from '@/stores/tripInfo'
import { describe, it, expect, beforeEach } from 'vitest'

describe('useTripInfoStore', () => {
  let store

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useTripInfoStore()
    sessionStorage.clear()
  })

  it('初始化 state 正確', () => {
    expect(store.articles).toEqual([])
    expect(store.keyword).toBe('')
    expect(store.tag).toEqual([])
    expect(store.isLoading).toBe(false)
    expect(store.error).toBe(null)
  })

  it('新增文章後，articles 長度應增加', () => {
    store.addArticle({ title: 'Test', tags: ['vue'] })
    expect(store.articles.length).toBe(1)
    expect(store.articles[0].title).toBe('Test')
  })

  it('updateArticle 可以更新指定文章內容', () => {
    store.addArticle({ title: 'Old Title', tags: ['a'] })
    const id = store.articles[0].id
    store.updateArticle(id, { title: 'New Title' })
    expect(store.articles[0].title).toBe('New Title')
  })

  it('deleteArticle 可以刪除對應 id 的文章', () => {
    store.addArticle({ title: 'To Delete', tags: [] })
    const id = store.articles[0].id
    store.deleteArticle(id)
    expect(store.articles.length).toBe(0)
  })

  it('filteredArticles 可以根據 keyword 篩選', () => {
    store.articles = [
      { title: 'Vue is great', tags: ['frontend'] },
      { title: 'React is nice', tags: ['frontend'] },
    ]
    store.keyword = 'vue'
    expect(store.filteredArticles.length).toBe(1)
    expect(store.filteredArticles[0].title).toBe('Vue is great')
  })

  it('filteredArticles 可以根據 tag 篩選', () => {
    store.articles = [
      { title: 'Post 1', tags: ['A', 'B'] },
      { title: 'Post 2', tags: ['B'] },
    ]
    store.tag = ['A']
    expect(store.filteredArticles.length).toBe(1)
    expect(store.filteredArticles[0].title).toBe('Post 1')
  })

  it('filteredArticles 可以同時用 keyword + tag 篩選', () => {
    store.articles = [
      { title: 'Vue trip', tags: ['Taiwan'] },
      { title: 'React trip', tags: ['Japan'] },
    ]
    store.keyword = 'vue'
    store.tag = ['Taiwan']
    expect(store.filteredArticles.length).toBe(1)
    expect(store.filteredArticles[0].title).toBe('Vue trip')
  })
})
