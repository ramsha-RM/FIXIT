import jobPicture1 from '../assets/Dashboard-imgs/Rectangle- (1).png'
import jobPicture2 from '../assets/Dashboard-imgs/Rectangle- (2).png'
import jobPicture3 from '../assets/Dashboard-imgs/Rectangle- (3).png'
import jobPicture4 from '../assets/Dashboard-imgs/Rectangle- (4).png'
import jobPicture5 from '../assets/Dashboard-imgs/Rectangle- (5).png'

export const jobPictures = [
  jobPicture1,
  jobPicture2,
  jobPicture3,
  jobPicture4,
  jobPicture5,
]

export const mockJobs = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: 'Water Tapes Changing',
  description: 'Lorem ipsum dolor sit amet, consectetur.',
  location: 'Wilson road, California',
  category: 'Home decor',
  trade: 'Plumber',
  extra: '+2',
  date: 'May 02, 2024',
}))

export const mockJobDetail = {
  title: 'Water Tapes Changing',
  description:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  category: 'Plumbing',
  location: 'Wilson Road, California, USA',
  date: 'May 02, 2024',
  pictures: jobPictures,
}
