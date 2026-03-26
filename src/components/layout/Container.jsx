import clsx from 'clsx'

const Container = ({ children, className = '', size = 'default' }) => {
  return (
    <div
      className={clsx(
        'mx-auto px-6 lg:px-12',
        {
          'max-w-7xl': size === 'default',
          'max-w-5xl': size === 'small',
          'max-w-screen-2xl': size === 'wide',
        },
        className
      )}
    >
      {children}
    </div>
  )
}

export default Container
