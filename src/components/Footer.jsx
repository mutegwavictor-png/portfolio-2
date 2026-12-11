import { profile } from '../data/portfolio'

function Footer () {
  return (
    <footer className='py-8 text-center text-gray-500 border-t border-gray-800'>
      <p>
        @ {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}

export default Footer
