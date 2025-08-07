import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Calendar, Plus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { forumPosts } from '../data/mockData';
import { format } from 'date-fns';
import { toast } from 'react-hot-toast';

const Community: React.FC = () => {
  const { user } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showReplies, setShowReplies] = useState<Record<string, boolean>>({});
  const [newComment, setNewComment] = useState<Record<string, string>>({});
  const [isNewPostModalOpen, setIsNewPostModalOpen] = useState(false);
  const [newPostForm, setNewPostForm] = useState({
    title: '',
    content: '',
    category: ''
  });
  const [posts, setPosts] = useState(forumPosts);
  
  // Get unique categories
  const categories = ['all', ...Array.from(
    new Set(posts.map(post => post.category))
  )];
  
  // Filter posts by category
  const filteredPosts = activeCategory === 'all'
    ? posts
    : posts.filter(post => post.category === activeCategory);
  
  const toggleReplies = (postId: string) => {
    setShowReplies(prev => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };
  
  const handleCommentChange = (postId: string, value: string) => {
    setNewComment(prev => ({
      ...prev,
      [postId]: value,
    }));
  };
  
  const handleCommentSubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    
    if (!newComment[postId]?.trim() || !user) return;
    
    // In a real app, this would be an API call to add a comment
    console.log(`Adding comment to post ${postId}: ${newComment[postId]}`);
    
    // Clear comment field
    setNewComment(prev => ({
      ...prev,
      [postId]: '',
    }));
    
    // Ensure replies are shown
    setShowReplies(prev => ({
      ...prev,
      [postId]: true,
    }));
  };

  const handleNewPostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('You must be logged in to create a post');
      return;
    }
    
    if (!newPostForm.title.trim() || !newPostForm.content.trim() || !newPostForm.category) {
      toast.error('Please fill in all fields');
      return;
    }
    
    // Create new post
    const newPost = {
      id: `post-${Date.now()}`,
      userId: user.id,
      title: newPostForm.title,
      content: newPostForm.content,
      category: newPostForm.category,
      date: new Date().toISOString().split('T')[0],
      likes: 0,
      comments: []
    };
    
    // Add the post to the list
    setPosts(prev => [newPost, ...prev]);
    
    // Reset form and close modal
    setNewPostForm({
      title: '',
      content: '',
      category: ''
    });
    setIsNewPostModalOpen(false);
    
    toast.success('Post created successfully!');
  };

  return (
    <div>
      {/* New Post Modal */}
      {isNewPostModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Create New Post</h2>
              <button
                onClick={() => setIsNewPostModalOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleNewPostSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={newPostForm.title}
                    onChange={e => setNewPostForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newPostForm.category}
                    onChange={e => setNewPostForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.filter(c => c !== 'all').map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Content
                  </label>
                  <textarea
                    value={newPostForm.content}
                    onChange={e => setNewPostForm(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-md"
                    rows={5}
                    required
                  />
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsNewPostModalOpen(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Community Forum</h1>
        <p className="text-gray-600">
          Connect with other sports enthusiasts, share tips, and discuss your favorite sports.
        </p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="md:w-1/4 space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold mb-3">Categories</h3>
            <ul className="space-y-2">
              {categories.map(category => (
                <li key={category}>
                  <button
                    className={`block w-full text-left px-3 py-2 rounded-md ${
                      activeCategory === category
                        ? 'bg-primary-50 text-primary-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-accent-50 border border-accent-100 rounded-lg p-4">
            <h3 className="font-semibold mb-3 text-accent-900">Start a Discussion</h3>
            <p className="text-accent-700 text-sm mb-4">
              Have a question or topic to discuss with the community?
            </p>
            <button 
              className="btn btn-accent w-full flex items-center justify-center"
              onClick={() => setIsNewPostModalOpen(true)}
            >
              <Plus size={16} className="mr-1" /> New Post
            </button>
          </div>
        </div>
        
        {/* Main content */}
        <div className="md:w-3/4">
          {/* Category title */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">
              {activeCategory === 'all'
                ? 'All Topics'
                : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
            </h2>
            <div className="text-sm text-gray-600">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'topic' : 'topics'}
            </div>
          </div>
          
          {/* Posts */}
          {filteredPosts.length > 0 ? (
            <div className="space-y-6">
              {filteredPosts.map(post => (
                <div key={post.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  {/* Post header */}
                  <div className="p-4 border-b">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-semibold">{post.title}</h3>
                      <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <img
                        src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150"
                        alt="User"
                        className="w-6 h-6 rounded-full object-cover mr-2"
                      />
                      <span className="mr-3">User</span>
                      <Calendar size={14} className="mr-1" />
                      <span>{format(new Date(post.date), 'MMM d, yyyy')}</span>
                    </div>
                  </div>
                  
                  {/* Post content */}
                  <div className="p-4">
                    <p className="mb-4 text-gray-700">{post.content}</p>
                    
                    <div className="flex justify-between items-center">
                      <button className="flex items-center text-gray-600 hover:text-primary-600">
                        <ThumbsUp size={16} className="mr-1" />
                        <span>{post.likes}</span>
                      </button>
                      
                      <button
                        className="flex items-center text-gray-600 hover:text-primary-600"
                        onClick={() => toggleReplies(post.id)}
                      >
                        <MessageSquare size={16} className="mr-1" />
                        <span>
                          {post.comments.length} {post.comments.length === 1 ? 'reply' : 'replies'}
                        </span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Comments */}
                  {showReplies[post.id] && (
                    <div className="bg-gray-50 p-4 border-t">
                      <h4 className="font-medium mb-3">Replies</h4>
                      
                      {post.comments.length > 0 ? (
                        <div className="space-y-4 mb-4">
                          {post.comments.map((comment, index) => (
                            <div key={index} className="bg-white p-3 rounded-lg shadow-sm">
                              <div className="flex items-center mb-2">
                                <img
                                  src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150"
                                  alt="User"
                                  className="w-6 h-6 rounded-full object-cover mr-2"
                                />
                                <span className="text-sm font-medium">User</span>
                                <span className="text-xs text-gray-500 ml-2">
                                  {format(new Date(comment.date), 'MMM d, yyyy')}
                                </span>
                              </div>
                              <p className="text-gray-700">{comment.content}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 italic mb-4">No replies yet. Be the first!</p>
                      )}
                      
                      {/* Add comment form */}
                      {user && (
                        <form onSubmit={(e) => handleCommentSubmit(e, post.id)}>
                          <div className="flex items-start">
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-8 h-8 rounded-full object-cover mr-3"
                            />
                            <div className="flex-1">
                              <textarea
                                className="input mb-2"
                                rows={2}
                                placeholder="Write a reply..."
                                value={newComment[post.id] || ''}
                                onChange={(e) => handleCommentChange(post.id, e.target.value)}
                                required
                              />
                              <button
                                type="submit"
                                className="btn btn-primary btn-sm"
                                disabled={!newComment[post.id]?.trim()}
                              >
                                Post Reply
                              </button>
                            </div>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
              <MessageSquare size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium mb-2">No discussions found</h3>
              <p className="text-gray-600 mb-4">
                {activeCategory === 'all'
                  ? "There are no discussions yet. Be the first to start one!"
                  : `There are no discussions in the ${activeCategory} category yet.`}
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => setIsNewPostModalOpen(true)}
              >
                <Plus size={16} className="mr-1" /> Start a Discussion
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Community;