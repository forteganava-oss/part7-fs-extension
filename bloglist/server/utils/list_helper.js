const dummy = (blogs) => {
   if (blogs) return 1
   
}

const totalLikes = (blogs) => {
    return blogs.reduce((sum,blog)=>sum + blog.likes,0)

}

const favoriteBlog = (blogs) => {
    const likesArray = blogs.map(blog => blog.likes)
    const maxLikes = Math.max(...likesArray)
    return blogs.filter(blog => blog.likes === maxLikes)[0]
}

const mostBlogs = (blogs) => {
    if (blogs.length === 0) return null
    const mostBlog = blogs.reduce((accum,blog) => {
        const currAuthor = blog.author
        accum.counts[currAuthor] = (accum.counts[currAuthor] || 0) +1
        if (accum.counts[currAuthor] > accum.maxCount) {
            accum.maxCount = accum.counts[currAuthor]
            accum.maxAuthor = currAuthor
        } 
        return accum
    }, {counts: {}, maxAuthor: blogs[0].author, maxCount: 0}
    )
    return {author: mostBlog.maxAuthor,blogs: mostBlog.maxCount}
}

const mostLikes = (blogs) => {
    if (blogs.length == 0) return null
    const mostLike = blogs.reduce((accum,blog) => {
        const currAuthor = blog.author
        accum.likes[currAuthor] = (accum.likes[currAuthor]||0) + blog.likes
        if (accum.likes[currAuthor] > accum.maxCount){
            accum.maxCount = accum.likes[currAuthor]
            accum.maxAuthor = currAuthor
        }
        return accum
    },{likes: {}, maxAuthor: blogs[0].author, maxCount: 0}
)
return {author: mostLike.maxAuthor,likes: mostLike.maxCount}
}


module.exports = {dummy,totalLikes,favoriteBlog,mostBlogs,mostLikes}

