import { useState } from 'react'
import { Play, Eye, ThumbsUp, Calendar, ExternalLink, Youtube, Gamepad2, Trophy, Users } from 'lucide-react'
import { Button } from '../ui/button'

export default function YouTubeSection() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Videos', icon: Youtube },
    { id: 'dbh', name: 'Detroit Become Human', icon: Gamepad2 },
    { id: 'assassins', name: "Assassin's Creed", icon: Trophy },
    { id: 'ghost', name: 'Ghost of Tsushima', icon: Users }
  ]

  const videos = [
    {
      id: 1,
      title: 'Detroit: Become Human - Chapter 8: Broken (Markus’s Devastation)',
      description: "'Broken' is a pivotal chapter in Markus's story, where his seemingly peaceful life with Carl is shattered in an instant. After an emotional confrontation, Markus is left questioning his role as an android and the injustices imposed on his kind.",
      thumbnail: `${import.meta.env.BASE_URL}images/youtube/1.jpg`,
      duration: '08:15',
      uploadDate: '2024-01-15',
      category: 'dbh',
      videoId: 'dkGo5KA85W4', // Placeholder YouTube ID
      tags: ['Detroit - Become Human', 'Gaming']
    },
    {
      id: 2,
      title: "The Treasure Fleet - High Seas Ambush | Assassin's Creed IV: Black Flag",
      description: "Set sail with Edward Kenway in 'The Treasure Fleet' mission of Assassin's Creed IV: Black Flag! In this thrilling chapter, Edward targets a heavily guarded Spanish treasure fleet, leading to explosive naval battles and high-risk boarding actions.",
      thumbnail: `${import.meta.env.BASE_URL}images/youtube/2.jpg`,
      duration: '21:56',
      uploadDate: '2025-03-02',
      category: 'assassins',
      videoId: 'ahk4OtSnXH8&t=197s',
      tags: ['Assassins Creed', 'Black Flag', 'Adventure', 'Combat']
    },
    {
      id: 3,
      title: 'Ghost of Tsushima - A New Horizon: Jin’s Path to Redemption',
      description: 'In A New Horizon, Jin Sakai embarks on a pivotal journey across Tsushima, stepping beyond his past and embracing the path of the Ghost.',
      thumbnail: `${import.meta.env.BASE_URL}images/youtube/3.jpg`,
      duration: '24:34',
      uploadDate: '2025-03-16',
      category: 'ghost',
      videoId: 'B0MgA8Wzafc',
      tags: ['Ghost of Tsushima', 'Samurai', 'Jin Sakai']
    },
    {
      id: 4,
      title: 'Detroit: Become Human - Chapter 7: Stormy Night (Kara’s Turning Point)',
      description: "In 'Stormy Night', the tension in Todd’s household reaches its breaking point. This pivotal chapter follows Kara as she faces a critical moment that will change her and Alice's lives forever. ",
      thumbnail: `${import.meta.env.BASE_URL}images/youtube/4.jpg`,
      duration: '09:30',
      uploadDate: '2025-04-13',
      category: 'dbh',
      videoId: '64K34uX2gSk',
      tags: ['Detroit - Become Human', 'Gaming']
    },
    {
      id: 5,
      title: "Claiming What's Due - Treasure Hunt Begins | Assassin's Creed IV: Black Flag",
      description: "Edward Kenway sets his sights on the treasure in the thrilling 'Claiming What's Due' mission in Assassin's Creed IV: Black Flag!",
      thumbnail: `${import.meta.env.BASE_URL}images/youtube/5.jpg`,
      duration: '15:39',
      uploadDate: '2025-04-13',
      category: 'assassins',
      videoId: 'nn2vgz_LkW4',
      tags: ['Assassins Creed', 'Black Flag', 'Edward']
    },
    {
      id: 6,
      title: 'Ghost of Tsushima - The Husband: Lady Masako’s Search for the Truth ',
      description: "In The Husband, Jin Sakai continues to assist Lady Masako in her relentless pursuit of justice.",
      thumbnail: `${import.meta.env.BASE_URL}images/youtube/6.jpg`,
      duration: '18:19',
      uploadDate: '2025-04-17',
      category: 'ghost',
      videoId: 'rX2kH0-eRIE',
      tags: ['Ghost of Tsushima', 'Jin Sakai', 'Lady Masako']
    }
  ]

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory)

  const channelStats = {
    subscribers: '1.2K',
    totalViews: '150K+',
    videos: '45+',
    avgViews: '8.5K'
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  return (
    <section id="youtube" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Youtube className="w-12 h-12 text-red-500 mr-4" />
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="gradient-text">NeoCheckpoint</span> 
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Join me on epic gaming adventures through immersive worlds, challenging missions, 
            and unforgettable moments in gaming history.
          </p>

          {/* Channel Stats */}
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {Object.entries(channelStats).map(([key, value]) => (
              <div key={key} className="glass-effect p-4 rounded-2xl hover-lift">
                <div className="text-2xl font-bold gradient-text">{value}</div>
                <div className="text-sm text-muted-foreground capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </div>
            ))}
          </div> */}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 hover-lift ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'glass-effect hover:bg-primary/10'
              }`}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="group glass-effect rounded-3xl overflow-hidden hover-lift transition-all duration-500"
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                
                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 z-20 bg-black/80 text-white px-2 py-1 rounded text-sm font-medium">
                  {video.duration}
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button 
                    className="w-16 h-16 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                    onClick={() => window.open(`https://youtube.com/watch?v=${video.videoId}`, '_blank')}
                  >
                    <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                  </button>
                </div>

                {/* Placeholder thumbnail */}
                <img
  src={video.thumbnail}
  alt={video.title}
  className="w-full h-full object-cover"
/>
              </div>

              {/* Video Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:gradient-text transition-all duration-300">
                  {video.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {video.description}
                </p>

                {/* Video Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-4">
                    {/* <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{video.views}</span>
                    </div> */}
                    {/* <div className="flex items-center space-x-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{video.likes}</span>
                    </div> */}
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(video.uploadDate)}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {video.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Watch Button */}
                <Button 
                  className="w-full rounded-xl hover-lift"
                  onClick={() => window.open(`https://youtube.com/watch?v=${video.videoId}`, '_blank')}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Watch Video
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="glass-effect p-8 rounded-3xl max-w-2xl mx-auto">
            <Youtube className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">
              Subscribe to <span className="gradient-text">NeoCheckpoint</span>
            </h3>
            <p className="text-muted-foreground mb-6">
              Don't miss out on epic gaming content! Subscribe for weekly uploads featuring 
              the latest games, epic missions, and gaming tutorials.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold rounded-2xl hover-lift bg-red-500 hover:bg-red-600 text-white"
                onClick={() => window.open('https://youtube.com/@neocheckpoint279', '_blank')}
              >
                <Youtube className="w-5 h-5 mr-2" />
                Subscribe Now
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold rounded-2xl hover-lift border-2 border-primary text-foreground hover:bg-primary/10 hover:text-foreground"
                onClick={() => window.open('https://youtube.com/@neocheckpoint279/playlists', '_blank')}
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                View Playlists
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

