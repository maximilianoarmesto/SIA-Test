'use server'

import { db } from '@/db'
import { users, posts } from '@/db/schema'
import type { User, Post } from '@/db/schema'

export async function getUsersAction(): Promise<User[]> {
  try {
    return await db.select().from(users)
  } catch (error) {
    console.error('Error fetching users:', error)
    return []
  }
}

export async function getPostsAction(): Promise<Post[]> {
  try {
    return await db.select().from(posts)
  } catch (error) {
    console.error('Error fetching posts:', error)
    return []
  }
}

export async function createUserAction(name: string, email: string): Promise<User | null> {
  try {
    const [newUser] = await db
      .insert(users)
      .values({ name, email })
      .returning()
    
    return newUser
  } catch (error) {
    console.error('Error creating user:', error)
    return null
  }
}