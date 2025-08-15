import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Play, FileText, Sparkles, Video, Twitter, Youtube, Copy } from 'lucide-react';

interface VideoProcessorProps {}

const supportedPlatforms = [
  { name: 'YouTube', icon: Youtube, color: 'text-red-500' },
  { name: 'Twitter', icon: Twitter, color: 'text-blue-400' },
  { name: 'TikTok', icon: Video, color: 'text-pink-500' },
  { name: 'Instagram', icon: Video, color: 'text-purple-500' },
];

export function VideoProcessor({}: VideoProcessorProps) {
  const [url, setUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [outputType, setOutputType] = useState<'blog' | 'summary' | 'script'>('blog');

  const [blogContent, setBlogContent] = useState<string>('');
  const [summaryContent, setSummaryContent] = useState<string>('');
  const [scriptContent, setScriptContent] = useState<string>('');

  const [showBlogPanel, setShowBlogPanel] = useState(false);
  const [showSummaryPanel, setShowSummaryPanel] = useState(false);
  const [showScriptPanel, setShowScriptPanel] = useState(false);

  const { toast } = useToast();

  const validateUrl = (url: string): boolean => {
    const patterns = [
      /youtube\.com\/watch\?v=/,
      /youtu\.be\//,
      /twitter\.com\/.*\/status\//,
      /x\.com\/.*\/status\//,
      /tiktok\.com\/.*\/video\//,
      /instagram\.com\/.*\/reel\//,
    ];
    return patterns.some(pattern => pattern.test(url));
  };

  const handleProcess = async () => {
    if (!url.trim()) {
      toast({
        title: "Please enter a URL",
        description: "Add a video URL to get started",
        variant: "destructive",
      });
      return;
    }

    if (!validateUrl(url)) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid video URL from supported platforms",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const res = await fetch("http://localhost:8000/process-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();

      if (data.type === "transcript") {
        toast({
          title: "Transcript Ready",
          description: "The transcript was successfully retrieved.",
        });

        if (outputType === 'blog') {
          setBlogContent(data.blog_post || "Placeholder blog post...");
          setShowBlogPanel(true);
        } else if (outputType === 'summary') {
          setSummaryContent(data.summary || "Placeholder summary...");
          setShowSummaryPanel(true);
        } else if (outputType === 'script') {
          setScriptContent(data.script || "Placeholder script...");
          setShowScriptPanel(true);
        }
      } else if (data.type === "audio") {
        toast({
          title: "Audio Downloaded",
          description: "No transcript found, audio is ready for transcription.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Processing Failed",
        description: "Could not process this video.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Content copied to clipboard.",
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* URL Input Section */}
      <Card className="glass shadow-glass p-8">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold gradient-text">
              Transform Any Video into Content
            </h2>
            <p className="text-muted-foreground">
              Paste your video URL and let AI create amazing content for you
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Input
                type="url"
                placeholder="https://youtube.com/watch?v=... or https://twitter.com/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-12 h-14 text-lg glass border-white/20 focus:border-accent/50 focus:ring-accent/30"
                disabled={isProcessing}
              />
              <Play className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>

            {/* Output Type Selection */}
            <div className="flex gap-2 justify-center">
              {[
                { type: 'blog' as const, label: 'Blog Post', icon: FileText },
                { type: 'summary' as const, label: 'Summary', icon: Sparkles },
                { type: 'script' as const, label: 'Script', icon: Video },
              ].map(({ type, label, icon: Icon }) => (
                <Button
                  key={type}
                  variant={outputType === type ? 'hero' : 'glass'}
                  size="sm"
                  onClick={() => setOutputType(type)}
                  disabled={isProcessing}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Button>
              ))}
            </div>

            <Button
              onClick={handleProcess}
              disabled={isProcessing || !url.trim()}
              className="w-full h-14 text-lg"
              variant="hero"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Processing Magic...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  Transform Video
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Blog Post Panel */}
      {showBlogPanel && (
        <Card className="glass shadow-glass p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Generated Blog Post</h3>
            <Button variant="ghost" size="sm" onClick={() => handleCopy(blogContent)} className="gap-2">
              <Copy className="h-4 w-4" /> Copy
            </Button>
          </div>
          <Textarea value={blogContent} onChange={(e) => setBlogContent(e.target.value)} rows={12} className="resize-y" />
        </Card>
      )}

      {/* Summary Panel */}
      {showSummaryPanel && (
        <Card className="glass shadow-glass p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Generated Summary</h3>
            <Button variant="ghost" size="sm" onClick={() => handleCopy(summaryContent)} className="gap-2">
              <Copy className="h-4 w-4" /> Copy
            </Button>
          </div>
          <Textarea value={summaryContent} onChange={(e) => setSummaryContent(e.target.value)} rows={8} className="resize-y" />
        </Card>
      )}

      {/* Script Panel */}
      {showScriptPanel && (
        <Card className="glass shadow-glass p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Generated Script</h3>
            <Button variant="ghost" size="sm" onClick={() => handleCopy(scriptContent)} className="gap-2">
              <Copy className="h-4 w-4" /> Copy
            </Button>
          </div>
          <Textarea value={scriptContent} onChange={(e) => setScriptContent(e.target.value)} rows={10} className="resize-y" />
        </Card>
      )}

      {/* Supported Platforms */}
      <Card className="glass shadow-glass p-6">
        <div className="text-center space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Supported Platforms</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {supportedPlatforms.map(({ name, icon: Icon, color }) => (
              <Badge key={name} variant="secondary" className="glass p-3 gap-2 text-foreground border-white/20">
                <Icon className={`h-4 w-4 ${color}`} />
                {name}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">More platforms coming soon!</p>
        </div>
      </Card>
    </div>
  );
}
