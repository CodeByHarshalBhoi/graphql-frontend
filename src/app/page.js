"use client";

import { useQuery, gql } from "@apollo/client";

const query = gql`
  query getTodosWithUser {
    getTodos {
      id
      title
      user {
        name
        email
      }
    }
  }
`;

export default function Home() {
  const { data, loading, error } = useQuery(query);
  
  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center py-8 animate-fade-in">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <div className="text-lg text-gray-600 font-medium">Loading your dashboard...</div>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center py-8 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center animate-bounce">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <div className="text-lg text-red-600 font-medium">Error: {error.message}</div>
      </div>
    </div>
  );
  
  const todos = data?.getTodos || [];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
      </div>
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-white/20 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
                    Todo Dashboard
                  </h1>
                </div>
                <p className="text-lg text-gray-600 font-medium">
                  ✨ Manage and track all your tasks in one place
                </p>
              </div>
              <div className="mt-6 sm:mt-0 sm:ml-8">
                <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 rounded-2xl px-6 py-4 shadow-2xl">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                        <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-bold text-white/90 uppercase tracking-wider">
                        {todos.length} Total Tasks
                      </p>
                      <p className="text-xs text-white/70">Active Projects</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-emerald-50 to-green-100 backdrop-blur-sm rounded-2xl border border-emerald-200/50 p-8 shadow-xl relative overflow-hidden">
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-right">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wider mb-2">Total Tasks</p>
              <p className="text-4xl font-black text-emerald-800">{todos.length}</p>
              <div className="mt-4 w-full bg-emerald-200/50 rounded-full h-2">
                <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full" style={{ width: `${Math.min((todos.length / 50) * 100, 100)}%` }}></div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 backdrop-blur-sm rounded-2xl border border-blue-200/50 p-8 shadow-xl relative overflow-hidden">
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="text-right">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-sm font-semibold text-blue-700 uppercase tracking-wider mb-2">Unique Users</p>
              <p className="text-4xl font-black text-blue-800">
                {new Set(todos.map(todo => todo.user.name)).size}
              </p>
              <div className="mt-4 w-full bg-blue-200/50 rounded-full h-2">
                <div className="bg-gradient-to-br from-blue-400 to-indigo-500 h-2 rounded-full" style={{ width: `${Math.min((new Set(todos.map(todo => todo.user.name)).size / 20) * 100, 100)}%` }}></div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-pink-100 backdrop-blur-sm rounded-2xl border border-purple-200/50 p-8 shadow-xl relative overflow-hidden">
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-right">
                  <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-sm font-semibold text-purple-700 uppercase tracking-wider mb-2">Latest Update</p>
              <p className="text-4xl font-black text-purple-800">Today</p>
              <div className="mt-4 w-full bg-purple-200/50 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-2 rounded-full"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-amber-50 to-orange-100 backdrop-blur-sm rounded-2xl border border-amber-200/50 p-8 shadow-xl relative overflow-hidden">
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="text-right">
                  <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-sm font-semibold text-amber-700 uppercase tracking-wider mb-2">Performance</p>
              <p className="text-4xl font-black text-amber-800">98%</p>
              <div className="mt-4 w-full bg-amber-200/50 rounded-full h-2">
                <div className="bg-gradient-to-r from-amber-400 to-orange-500 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Todo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {todos.map((todo, index) => (
            <div 
              key={todo.id} 
              className="group bg-gradient-to-br from-white/95 to-blue-50/30 backdrop-blur-xl rounded-3xl border border-white/50 shadow-2xl relative overflow-hidden"
            >
              
              {/* Card Header */}
              <div className="p-8 pb-6 relative">
                <div className="flex items-start justify-between mb-4">
                  <span className="inline-flex items-center px-4 py-2 rounded-2xl text-sm font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 text-white shadow-lg">
                    Task #{todo.id}
                  </span>
                  <div className="flex-shrink-0">
                    <div className="w-4 h-4 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full shadow-lg"></div>
                  </div>
                </div>
                
                <h3 className="text-base font-semibold text-gray-800 leading-7 line-clamp-3">
                  {todo.title}
                </h3>
              </div>
              
              {/* Card Footer */}
              <div className="px-8 py-6 bg-gradient-to-r from-gray-50/80 via-blue-50/40 to-indigo-50/60 rounded-b-3xl border-t border-white/50 backdrop-blur-sm">
                <div className="flex items-center space-x-5">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl">
                      <span className="text-lg font-black text-white">
                        {todo.user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-800 truncate">
                      {todo.user.name}
                    </p>
                    <p className="text-xs text-gray-600 truncate">
                      {todo.user.email}
                    </p>
                  </div>
                  
                  {/* Status Indicator */}
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl flex items-center justify-center shadow-md">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {todos.length === 0 && (
          <div className="text-center py-20">
            <div className="relative">
              {/* Background Circles */}
              <div className="absolute inset-0 w-32 h-32 mx-auto bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-2xl"></div>
              <div className="absolute inset-0 w-24 h-24 mx-auto bg-gradient-to-br from-indigo-400/20 to-pink-400/20 rounded-full blur-xl"></div>
              
              {/* Main Icon */}
              <div className="relative w-28 h-28 mx-auto mb-8 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
            
            <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 mb-4">
              No todos found
            </h3>
            <p className="text-xl text-gray-600 font-medium mb-8">Get started by creating your first todo.</p>
            
            {/* Call to Action Button */}
            <button className="bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl">
              ✨ Create Your First Todo
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
