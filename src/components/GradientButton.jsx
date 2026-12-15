import { Link } from 'react-router-dom'

export default function GradientButton({ to, href = '#contact', children, className = '', ...props }) {
  const classes = `gradient-button ${className}`.trim()
  const label = (
    <>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </>
  )

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {label}
      </Link>
    )
  }

  return (
    <a className={classes} href={href} {...props}>
      {label}
    </a>
  )
}
