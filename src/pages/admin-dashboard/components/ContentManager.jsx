import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const ContentManager = () => {
  const [activeTab, setActiveTab] = useState('blog');
  const [blogTitle, setBlogTitle] = useState('');
  const [blogContent, setBlogContent] = useState('');

  const tabs = [
    { id: 'blog', label: 'Blog Posts', icon: 'FileText' },
    { id: 'projects', label: 'Projects', icon: 'FolderOpen' },
    { id: 'resume', label: 'Resume', icon: 'User' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "React Performance Optimization Tips",
      status: "published",
      views: 1247,
      comments: 23,
      publishedAt: "2025-07-28"
    },
    {
      id: 2,
      title: "Building Scalable Node.js Applications",
      status: "draft",
      views: 0,
      comments: 0,
      publishedAt: null
    },
    {
      id: 3,
      title: "Modern CSS Techniques for 2025",
      status: "published",
      views: 892,
      comments: 15,
      publishedAt: "2025-07-25"
    }
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      status: "featured",
      technologies: ["React", "Node.js", "MongoDB"],
      views: 456
    },
    {
      id: 2,
      title: "Task Management App",
      status: "active",
      technologies: ["Vue.js", "Express", "PostgreSQL"],
      views: 234
    },
    {
      id: 3,
      title: "Weather Dashboard",
      status: "archived",
      technologies: ["React", "API Integration", "Chart.js"],
      views: 123
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      published: "bg-emerald-100 text-emerald-800",
      draft: "bg-amber-100 text-amber-800",
      featured: "bg-primary/10 text-primary",
      active: "bg-cyan-100 text-cyan-800",
      archived: "bg-gray-100 text-gray-600"
    };
    return colors?.[status] || colors?.draft;
  };

  const handleCreatePost = () => {
    if (blogTitle?.trim()) {
      console.log("Creating blog post:", { title: blogTitle, content: blogContent });
      setBlogTitle('');
      setBlogContent('');
    }
  };

  const renderBlogContent = () => (
    <div className="space-y-6">
      <div className="p-4 border border-border rounded-lg">
        <h3 className="font-medium text-foreground mb-4">Create New Post</h3>
        <div className="space-y-4">
          <Input
            label="Post Title"
            placeholder="Enter blog post title"
            value={blogTitle}
            onChange={(e) => setBlogTitle(e?.target?.value)}
          />
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Content
            </label>
            <textarea
              className="w-full h-32 px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Write your blog content in markdown..."
              value={blogContent}
              onChange={(e) => setBlogContent(e?.target?.value)}
            />
          </div>
          <div className="flex space-x-3">
            <Button
              variant="default"
              iconName="Save"
              iconPosition="left"
              onClick={handleCreatePost}
            >
              Save Draft
            </Button>
            <Button
              variant="outline"
              iconName="Eye"
              iconPosition="left"
            >
              Preview
            </Button>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-medium text-foreground mb-4">Recent Posts</h3>
        <div className="space-y-3">
          {blogPosts?.map((post) => (
            <div key={post?.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="font-medium text-foreground">{post?.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post?.status)}`}>
                    {post?.status}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Icon name="Eye" size={14} />
                    <span>{post?.views}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="MessageCircle" size={14} />
                    <span>{post?.comments}</span>
                  </span>
                  {post?.publishedAt && (
                    <span>{post?.publishedAt}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" iconName="Edit" />
                <Button variant="ghost" size="sm" iconName="Trash2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProjectsContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-foreground">Portfolio Projects</h3>
        <Button
          variant="default"
          iconName="Plus"
          iconPosition="left"
          size="sm"
        >
          Add Project
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {projects?.map((project) => (
          <div key={project?.id} className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <h4 className="font-medium text-foreground">{project?.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project?.status)}`}>
                  {project?.status}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" iconName="Edit" />
                <Button variant="ghost" size="sm" iconName="ExternalLink" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {project?.technologies?.map((tech, index) => (
                  <span key={index} className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                    {tech}
                  </span>
                ))}
              </div>
              <span className="text-sm text-muted-foreground flex items-center space-x-1">
                <Icon name="Eye" size={14} />
                <span>{project?.views}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderResumeContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-foreground">Resume Management</h3>
        <Button
          variant="outline"
          iconName="Download"
          iconPosition="left"
          size="sm"
        >
          Download PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-medium text-foreground mb-3">Personal Information</h4>
            <div className="space-y-3">
              <Input label="Full Name" value="Ankit Jangid" />
              <Input label="Email" value="ankit@example.com" />
              <Input label="Phone" value="+1 (555) 123-4567" />
            </div>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-medium text-foreground mb-3">Professional Summary</h4>
            <textarea
              className="w-full h-24 px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Enter professional summary..."
              defaultValue="Full-stack developer with 5+ years of experience in React, Node.js, and cloud technologies..."
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-medium text-foreground mb-3">Skills</h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {["React", "Node.js", "TypeScript", "AWS", "MongoDB"]?.map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm flex items-center space-x-1">
                  <span>{skill}</span>
                  <Icon name="X" size={12} className="cursor-pointer hover:text-red-500" />
                </span>
              ))}
            </div>
            <Input placeholder="Add new skill" />
          </div>

          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-medium text-foreground mb-3">Recent Updates</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={14} className="text-emerald-500" />
                <span>PDF generated successfully</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={14} />
                <span>Last updated: 2025-07-30</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Download" size={14} />
                <span>Downloaded 23 times this month</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex space-x-3">
        <Button
          variant="default"
          iconName="Save"
          iconPosition="left"
        >
          Save Changes
        </Button>
        <Button
          variant="outline"
          iconName="RefreshCw"
          iconPosition="left"
        >
          Regenerate PDF
        </Button>
      </div>
    </div>
  );

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-bold text-foreground">
          Content Management
        </h2>
      </div>
      <div className="border-b border-border mb-6">
        <nav className="flex space-x-8">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      <div>
        {activeTab === 'blog' && renderBlogContent()}
        {activeTab === 'projects' && renderProjectsContent()}
        {activeTab === 'resume' && renderResumeContent()}
      </div>
    </div>
  );
};

export default ContentManager;