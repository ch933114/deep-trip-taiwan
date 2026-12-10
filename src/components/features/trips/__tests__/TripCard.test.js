import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import CardList from '@/components/features/trips/TripCard.vue'

describe('CardList.vue', () => {
  const articles = [
    {
      id: 1,
      title: '文章1',
      author: '作者A',
      publishedAt: '2025-07-03T12:00:00Z',
      tags: ['tag1', 'tag2'],
      summary: '文章摘要1',
    },
    {
      id: 2,
      title: '文章2',
      author: '作者B',
      publishedAt: '2025-07-02T12:00:00Z',
      tags: ['tag3'],
      summary: '文章摘要2',
    },
  ]

  it('displayType 不為 card 時不渲染列表', () => {
    const wrapper = mount(CardList, {
      props: { displayType: 'list', filteredArticles: articles },
    })
    expect(wrapper.find('ul').exists()).toBe(false)
  })

  it('displayType 為 card 時渲染正確數量卡片', () => {
    const wrapper = mount(CardList, {
      props: { displayType: 'card', filteredArticles: articles },
    })
    const cards = wrapper.findAll('li')
    expect(cards.length).toBe(2)
    expect(cards[0].text()).toContain('文章1')
    expect(cards[1].text()).toContain('作者B')
  })

  it('渲染正確的標籤與時間', () => {
    const wrapper = mount(CardList, {
      props: { displayType: 'card', filteredArticles: articles },
    })
    expect(wrapper.html()).toContain('tag1')
    expect(wrapper.html()).toContain('2025-07-03')
  })

  it('插槽被正確渲染', () => {
    const wrapper = mount(CardList, {
      props: { displayType: 'card', filteredArticles: articles },
      slots: {
        default: '<button class="test-btn">按鈕</button>',
      },
    })
    expect(wrapper.find('button.test-btn').exists()).toBe(true)
  })
})
