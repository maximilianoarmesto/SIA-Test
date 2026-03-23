import Link from 'next/link'
import { getUsersAction } from '@/lib/actions'

export default async function UsersPage() {
  const users = await getUsersAction()

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Users</h1>
        <Link
          href="/"
          className="text-blue-500 hover:text-blue-700 underline"
        >
          ← Back to Home
        </Link>
      </div>

      <div className="grid gap-4">
        {users.length > 0 ? (
          users.map((user) => (
            <div
              key={user.id}
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <h3 className="text-xl font-semibold">{user.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
              <p className="text-sm text-gray-500">
                Created: {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No users found.</p>
            <p className="text-sm text-gray-400">
              The database might be empty or not connected. Check your database
              connection and seed some data.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}