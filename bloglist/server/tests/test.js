const {test,describe} = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')


test('dummy returns one', ()=>{
    const blogs = []
    const result = listHelper.dummy(blogs)
    assert.strictEqual(result,1)
})

describe('total likes', () => {
  const emptyList = [];

  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://cwi.nl',
      likes: 5,
      __v: 0
    }
  ];

  const biggerList = [
    {
      _id: '5a422a851b54a676234d17f7',
      title: 'React patterns',
      author: 'Michael Chan',
      likes: 7
    },
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      likes: 5
    },
    {
      _id: '5a422b3a1b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      likes: 12
    }
  ];

  test('of empty list is zero', () => {
    const result = listHelper.totalLikes(emptyList);
    assert.strictEqual(result, 0);
  });

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog);
    assert.strictEqual(result, 5);
  });

  test('of a bigger list is calculated right', () => {
    const result = listHelper.totalLikes(biggerList);
    assert.strictEqual(result, 24);
  });
});

describe ('favorite blog', () => {
    const tblogs = [
    {
      _id: '5a422a851b54a676234d17f7',
      title: 'React patterns',
      author: 'Michael Chan',
      likes: 7
    },
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      likes: 5
    },
    {
      _id: '5a422b3a1b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      likes: 8
    },
    {
      _id: '5a422b3a1b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      likes: 4
    },
    {
      _id: '5a422b3a1b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      likes: 12
    },
    {
      _id: '5a422b3a1b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Michael Chan',
      likes: 12
    },
    {
      _id: '5a422b3a1b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Michael Chan',
      likes: 6
    },
  ];
  test ('first occurence of max likes' , () => {
    const result = listHelper.favoriteBlog(tblogs)
    assert.deepStrictEqual(result,tblogs[4])
  })
  test ('author with most blogs', () => {
    const result = listHelper.mostBlogs(tblogs)
    assert.deepStrictEqual(result,{author: "Edsger W. Dijkstra", blogs: 4})
  })
  test ('author with most likes', () => {
    const result = listHelper.mostLikes(tblogs)
    assert.deepStrictEqual(result,{author: "Edsger W. Dijkstra", likes:29})
  })

})

