import { VideoProcessor } from '@/components/VideoProcessor';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Video, Zap, ArrowRight, Brain, FileText, Share2, Play } from 'lucide-react';
import heroVisual from '@/assets/hero-visual.jpg';

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16">
              <Badge className="glass border-white/20 text-foreground px-4 py-2">
                <Sparkles className="h-4 w-4 mr-2" />
                Powered by Advanced AI
              </Badge>
              
              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  Turn Videos Into
                  <br />
                  <span className="gradient-text-accent">Amazing Content</span>
                </h1>
                
                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Transform any YouTube, Twitter, or social media video into engaging blog posts, 
                  summaries, and scripts with the power of AI.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button variant="hero" size="lg" className="gap-2 px-8 py-6 text-lg">
                  <Video className="h-5 w-5" />
                  Start Creating
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button variant="glass" size="lg" className="gap-2 px-8 py-6 text-lg">
                  <Play className="h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="glass rounded-2xl p-2 shadow-glass">
                <img 
                  src={heroVisual} 
                  alt="AI Video Processing Interface" 
                  className="w-full rounded-xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 glass rounded-xl p-4 animate-float">
                <Brain className="h-8 w-8 text-accent" />
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-xl p-4 animate-float" style={{ animationDelay: '1s' }}>
                <Zap className="h-8 w-8 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-16">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold gradient-text">
                Three Simple Steps
              </h2>
              <p className="text-xl text-muted-foreground">
                From video to content in minutes, not hours
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Video,
                  title: 'Paste URL',
                  description: 'Simply paste your video URL from any supported platform',
                  step: '01'
                },
                {
                  icon: Brain,
                  title: 'AI Processing',
                  description: 'Our advanced AI analyzes and extracts key insights from your video',
                  step: '02'
                },
                {
                  icon: FileText,
                  title: 'Get Content',
                  description: 'Receive polished blog posts, summaries, or scripts instantly',
                  step: '03'
                }
              ].map(({ icon: Icon, title, description, step }) => (
                <div key={step} className="glass rounded-2xl p-8 shadow-glass hover:shadow-glow transition-all duration-300 group">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-3 bg-gradient-primary rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <span className="text-2xl font-bold gradient-text-accent">{step}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{title}</h3>
                    <p className="text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Interface */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <VideoProcessor />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-primary/10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">
              Ready to Transform Your Videos?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of creators who save hours every week
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" className="gap-2 px-8 py-6 text-lg">
                <Sparkles className="h-5 w-5" />
                Get Started Free
              </Button>
              <Button variant="accent" size="lg" className="gap-2 px-8 py-6 text-lg">
                <Share2 className="h-5 w-5" />
                Share with Friends
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;