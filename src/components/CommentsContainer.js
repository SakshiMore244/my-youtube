import React from 'react'

const commentData= [
    {
        name: "Sakshi More", 
        text: "This is a comment",
        replies: [{
            name: "Madhura", 
            text: "This is a comment",
        }]
    },
    {
        name: "Madhura More", 
        text: "This is a comment",
        replies: [{
            name: "Madhura", 
            text: "This is a comment",
        }]
    },
    {
        name: "Shiv Pawar", 
        text: "This is a comment",
        replies: [{
            name: "Madhura", 
            text: "This is a comment",
            replies: [{
            name: "Madhura", 
            text: "This is a comment",
        }],
        }]
    },
    {
        name: "Sayali More", 
        text: "This is a comment",
        replies: [{
            name: "Madhura", 
            text: "This is a comment",
            replies: [{
            name: "Amit", 
            text: "This is a comment",
            replies: [{
            name: "Jaishree", 
            text: "This is a comment",
            replies: [{
            name: "Madhukar", 
            text: "This is a comment",
        }]
        }]
        }]
        }]
    },
    {
        name: "Sandip More", 
        text: "This is a comment",
        replies: [{
            name: "Madhura", 
            text: "This is a comment",
        }]
    },
]

const Comment = ({data}) =>{
    const {name, text, replies} = data;
return(
    <div className="flex gap-4 py-4">
        <img
          className="profile-avatar h-10 w-10 shrink-0 rounded-full object-cover"
          src="https://www.pngitem.com/pimgs/m/146-1468479_my-profile-icon-blank-profile-picture-circle-hd.png"
          alt={name}
        />
        <div className="min-w-0">
            <h3 className="text-sm font-medium text-[#0f0f0f]">{name}</h3>
            <p className="mt-1 text-sm leading-5 text-[#0f0f0f]">{text}</p>
        </div>
    </div> 
)
}

const CommentsList = ({comments}) =>{
    return  comments?.map((comment)=>{
        return <div key={comment.name}>
                <Comment data={comment} key={comment.name}/>
                <div className="ml-5 border-l border-[#d9d9d9] pl-5 sm:ml-12">
                    <CommentsList comments={comment.replies} />
                </div>
            </div>
    })
}
const CommentsContainer = () => {
  return (
    <div className="py-2">
        <h1 className="mb-2 text-xl font-bold text-[#0f0f0f]">Comments:</h1>
        <CommentsList comments={commentData}/>
    </div>
  )
}

export default CommentsContainer
