import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center gradient-mesh">
      <div className="text-center px-6">
        <div className="font-display font-extrabold text-[120px] md:text-[180px] leading-none text-gradient-cyan opacity-20 select-none">
          404
        </div>
        <h1 className="font-display font-bold text-2xl md:text-3xl text-text-primary -mt-8 mb-4">
          Page not found
        </h1>
        <p className="text-text-muted font-body mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-cyan text-bg-primary font-display font-bold text-sm hover:bg-accent-cyan/90 transition-all duration-300"
        >
          <FiArrowLeft size={14} />
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound
