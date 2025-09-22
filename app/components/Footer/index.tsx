import Image from "next/image";
import Link from "next/link";

// MIDDLE LINKS DATA
interface ProductType {
  id: number;
  section: string;
  link: string[];
}

interface Social {
  imgsrc: string,
  href: string,
}

const products: ProductType[] = [
  {
    id: 1,
    section: "Liên kết hữu ích",
    link: ['Trang chủ', 'Dịch vụ', 'Giới thiệu', 'Liên hệ'],
  }
]

const socialLinks: Social[] = [
  { imgsrc: '/images/Footer/insta.svg', href: "https://instagram.com/" },
  { imgsrc: '/images/Footer/dribble.svg', href: "https://dribble.com/" },
  { imgsrc: '/images/Footer/twitter.svg', href: "https://twitter.com/" },
  { imgsrc: '/images/Footer/youtube.svg', href: "https://youtube.com/" },
]


const footer = () => {
  return (
    <div className="footer-container bg-gradient-to-r from-purple-900 via-purple-800 to-blue-900 dark:bg-transparent relative" style={{background: 'linear-gradient(90deg, #330c41 0%, #1e1b4b 50%, #1e3a8a 100%)'}}>
      <div className="radial-bg hidden lg:block"></div>
      <div className="mx-auto max-w-2xl mt-64 pb-16 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <div className="mt-24 grid grid-cols-1 gap-y-10 gap-x-16 sm:grid-cols-2 lg:grid-cols-12 xl:gap-x-8">

          {/* COLUMN-1 */}

          <div className='col-span-6'>
            <img
              className="block h-12 w-20px mb-4"
              src={'/images/Logo/logo.svg'}
              alt="Crypto-Logo"
            />
            <h3 className='text-sm font-normal leading-9 mb-4 lg:mb-16'>Điện Lạnh Thanh Tú chuyên cung cấp dịch vụ sửa chữa, lắp đặt máy lạnh, tủ lạnh, máy giặt và hệ thống năng lượng mặt trời. Chất lượng - Uy tín - Giá cả cạnh tranh.</h3>
            <div className='flex gap-4'>
              {socialLinks.map((items, i) => (
                <Link href={items.href} key={i}><img src={items.imgsrc} alt={items.imgsrc} className='footer-icons' /></Link>
              ))}
            </div>
          </div>

          {/* CLOUMN-2/3 */}

          {products.map((product) => (
            <div key={product.id} className="group relative col-span-2">
              <p className="text-xl font-medium mb-9">{product.section}</p>
              <ul>
                {product.link.map((link: string, index: number) => (
                  <li key={index} className='mb-5'>
                    <Link href="/" className="text-sm font-normal mb-6 space-links">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-4">
            <h3 className="text-xl font-medium mb-9">Liên hệ</h3>
            <h4 className="text-sm font-normal mb-6 flex gap-2"><Image src={'/images/Footer/number.svg'} alt="number-icon" width={20} height={20} />0393.643.137</h4>
            <h4 className="text-sm font-normal mb-6 flex gap-2"><Image src={'/images/Footer/email.svg'} alt="email-icon" width={20} height={20} />thanhtupy@gmail.com</h4>
            <h4 className="text-sm font-normal mb-6 flex gap-2"><Image src={'/images/Footer/address.svg'} alt="address-icon" width={20} height={20} />05 Phạm Ngũ Lão, Phường Bình Phước, Tỉnh Đồng Nai</h4>
            <h4 className="text-sm font-medium mb-6 flex gap-2">
              <svg className="w-5 h-5 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Giờ làm việc: 7:00 - 18:00 (Thứ 2 - CN)
            </h4>
          </div>

        </div>
      </div>

      {/* All Rights Reserved */}

      <div className='py-8 px-4 border-t border-t-purple-400 dark:border-t-lightblue'>
        <h3 className='text-center'>@{new Date().getFullYear()} - Bản quyền thuộc về Điện Lạnh Thanh Tú - Hotline: 0393.643.137</h3>
      </div>

    </div>
  )
}

export default footer;
