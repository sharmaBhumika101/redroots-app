import { useState } from "react";
import { COMMUNITY_POSTS } from "@/lib/demoData";
import { Heart, MessageCircle, Users, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import PageTransition from "@/components/PageTransition";

const topicColors: Record<string, string> = {
  PCOS: "bg-primary/30 text-foreground",
  "Mental Health": "bg-mint/40 text-foreground",
  Cramps: "bg-cream text-foreground",
  Tips: "bg-sage/20 text-foreground",
};

const topics = ["PCOS", "Cramps", "Mental Health", "Tips"];

const Community = () => {
  const { t } = useI18n();
  const [posts, setPosts] = useState(COMMUNITY_POSTS);
  const [newPost, setNewPost] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("Tips");
  const [filter, setFilter] = useState("All");

  const handlePost = () => {
    if (!newPost.trim()) return;
    const post = {
      id: Date.now(),
      topic: selectedTopic,
      text: newPost.trim(),
      likes: 0,
      replies: 0,
      time: "Just now",
    };
    setPosts([post, ...posts]);
    setNewPost("");
  };

  const filtered = filter === "All" ? posts : posts.filter((p) => p.topic === filter);

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-gradient flex items-center gap-2">
            <Users size={22} /> {t("community.title")}
          </h1>
          <p className="text-sm text-muted-foreground">{t("community.subtitle")}</p>
        </div>

        {/* Create post */}
        <div className="glass-card rounded-2xl p-5 space-y-3">
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder={t("community.placeholder")}
            rows={3}
            className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-shadow"
          />
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground">{t("community.topic")}:</span>
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  selectedTopic === topic
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-primary/20"
                }`}
              >
                {topic}
              </button>
            ))}
            <button
              onClick={handlePost}
              disabled={!newPost.trim()}
              className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 disabled:opacity-40 transition-all"
            >
              <Send size={13} /> {t("community.post")}
            </button>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 flex-wrap">
          {["All", ...topics].map((topic) => (
            <button
              key={topic}
              onClick={() => setFilter(topic)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === topic ? "bg-secondary text-foreground" : "bg-muted hover:bg-primary/20"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="space-y-3">
          {filtered.map((post) => (
            <div key={post.id} className="glass-card rounded-2xl p-5 space-y-3 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${topicColors[post.topic] || "bg-muted"}`}>
                  {post.topic}
                </span>
                <span className="text-xs text-muted-foreground ml-auto">{post.time}</span>
              </div>
              <p className="text-sm leading-relaxed">{post.text}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Heart size={14} /> {post.likes}
                </button>
                <button className="flex items-center gap-1 hover:text-accent transition-colors">
                  <MessageCircle size={14} /> {post.replies}
                </button>
                <span className="ml-auto text-xs">Anonymous</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Community;
