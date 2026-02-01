import { Megaphone, Phone, User, CalendarCheck, ChevronRight, ChevronDown } from 'lucide-react';
import logo from '../assets/header-logo.webp';
import { useState } from 'react';
const Navbar = () => {
	const [contactClick, setContactClick] = useState(false);
	const handleContactClick = () => {
		if(contactClick){
			setContactClick(true);
		}
	}
	return (
		<nav className='fixed w-full top-0 '>
			<div className='  px-50 bg-[var(--accent-color)]  text-white flex justify-between  text-lg  leading-8  items-stretch  '>
				<div className='flex justify-between gap-2.5  py-1.5'>
					<Megaphone className='self-center' />
					<div> Blue Corona and RYNO Strategic Solutions have merged. Read more.</div>
				</div>

				<div className='flex justify-around gap-4'>
					<div className='px-4 bg-white text-[var(--accent-color)] flex items-center gap-2  ml-1'>
						<Phone />
						(855) 559-2726
					</div>
					<div className='flex items-center gap-1 cursor-pointer	'>
						<User className='fill-white' />
						<span>Client Login</span>
					</div>
				</div>
			</div>
			<div className='flex justify-between items-center  px-50 py-3 content-center mx-auto  '>
				<img src={logo} alt='header-logo' className='w-49' />
				<div className='flex justify-between gap-8 text-lg'>
					<div className='relative group/services'>
						<div className='cursor-pointer '>
							Services <ChevronDown className='inline self-center' />
						</div>
						<div className='h-8'></div>
						<div className='border-t-8 border-[var(--accent-color)] absolute  top-full left-0 w-48  flex flex-col gap-2 align-center invisible group-hover/services:visible'>
							<div className='w-full'>
								<div className='group cursor-pointer relative'>
									<div className=' relative flex justify-between  '>
										<div className='btn-primary-header flex justify-between w-full'>
											<span>Lead Generation</span>
											<span>
												<ChevronRight />
											</span>
										</div>
										<ul className=' absolute border-t-8 border-[var(--accent-color)]  -right-50 shadow-sm pb-2 px-0.5 invisible group-hover:visible '>
											<li className='btn-primary-header'>
												Digital Marketing
											</li>
											<li className='btn-primary-header'>Local SEO</li>
											<li className='btn-primary-header'>Website Design</li>
											<li className='btn-primary-header'>Email Marketing</li>
											<li className='btn-primary-header'>Pay per Click</li>
											<li className='btn-primary-header'>OTT Advertising</li>
											<li className='btn-primary-header'>SEO Services</li>
											<li className='btn-primary-header'>
												Social Media Marketing
											</li>
											<li className='btn-primary-header'>
												Google Local Services
											</li>
											<li className='btn-primary-header'>Yelp Advertising</li>
											<li className='btn-primary-header'>
												Google Bussiness Profile
											</li>
										</ul>
									</div>
								</div>
							</div>
							<div className='w-full relative flex justify-between btn-primary-header group/sub2'>
								<div className='flex justify-between w-full'>
									<span>LEAD CAPTURE</span>
									<span>
										<ChevronRight />
									</span>
								</div>

								<ul className='absolute -right-50 border-t-8 border-[var(--accent-color)]  shadow-sm pb-2 pr-13  invisible group-hover/sub2:visible '>
									<li className="btn-primary-header">Lead Capture Live</li>
									<li className="btn-primary-header">Blue Corona Chat</li>
									<li className="btn-primary-header">Lead Recovery</li>
									<li className="btn-primary-header">Tracking & Report</li>
								</ul>
							</div>
						</div>
					</div>
					<div>Industries</div>
					<div>Case Studies</div>
					<div>Blog</div>
					<div>Resources</div>
					<div>About</div>
					<div>Contact</div>
				</div>
				<div className='text-white bg-purple-900 flex gap-4 text-xl rounded-xl px-2.5 py-3 font-bold'>
					<CalendarCheck />
					<span>Request a Consultation</span>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
