import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'

const Comment = ({ comment }) => {
    return (
        <div className='my-2'>
            <div className='flex gap-3 items-start'>
                <Avatar>
                    <AvatarImage src={comment?.author?.profilePicture} />
                    <AvatarFallback>
                        {comment?.author?.username?.slice(0, 2).toUpperCase() || 'CN'}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <span className='font-bold text-sm'>{comment?.author?.username}</span>
                    <span className='font-normal pl-1'>{comment?.text}</span>
                </div>
            </div>
        </div>
    )
}

export default Comment
