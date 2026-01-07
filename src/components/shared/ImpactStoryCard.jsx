function ImpactStoryCard({ title, quote, tag, author, image, index }) {
  return (
    <div 
      className="group relative bg-white rounded-xl border border-gray-200 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full opacity-0 animate-fade-in"
      style={{ animationDelay: `${(index || 0) * 100}ms`, animationFillMode: 'forwards' }}
    >
      {/* Image */}
      {image && (
        <div className="relative w-full h-64 overflow-hidden rounded-t-xl">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent"></div>
          
          {/* Tag Overlay */}
          <div className="absolute top-4 left-4">
            <span className="inline-block bg-white/90 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-semibold">
              {tag}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-slate-800 mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <blockquote className="text-sm text-slate-600 italic mb-4 border-l-4 border-icon-color pl-4 leading-relaxed flex-grow">
          "{quote}"
        </blockquote>
        {author && (
          <p className="text-sm text-slate-500 font-medium mt-auto">
            — {author}
          </p>
        )}
      </div>
    </div>
  )
}

export default ImpactStoryCard

