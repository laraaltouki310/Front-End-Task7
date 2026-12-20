const posts = [
  { img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80", title: "Excepteur sint occaecat cupidatat non proident" },
  { img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80", title: "Quis nostrum exercitationem ullam corporis suscipit" },
  { img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=500&q=80", title: "Lorem ipsum dolor sit amet, consectetur adipiscing" },
];

const BlogSection = () => {
  return (
    <section id="resources" className="py-16 px-6 bg-[#EDFAFA]/60">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-[11px] uppercase tracking-widest text-teal-500 font-semibold">Resources</p>
        <h2 className="text-center text-xl font-bold text-gray-900 mt-1 mb-8">Stay in the know</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm">
              <img src={post.img} alt={post.title} className="w-full h-36 object-cover" />
              <div className="p-5">
                <h3 className="text-sm font-bold text-gray-800">{post.title}</h3>
                <p className="text-xs text-gray-500 mt-2">
                  Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
                </p>
                <button className="mt-4 bg-[#18C5D0] text-white text-xs px-4 py-1.5 rounded">
                  Read more
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;