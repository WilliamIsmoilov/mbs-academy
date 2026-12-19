'use client'

import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'
import { companies } from '@/constants'
import useTranslate from '@/hooks/use-transalte'
import Image from 'next/image'
import Link from 'next/link'
import Autoplay from 'embla-carousel-autoplay'

const Hero = () => {
  const t = useTranslate()
  return (
    <>
      <div className='container mx-auto grid min-h-[80vh] max-w-6xl grid-cols-2 gap-8 max-md:grid-cols-1 max-md:pt-32 max-md:px-4'>
        <div className='flex-col flex space-y-4 self-center'>
          <h1 className='font-spaceGrotesk text-5xl font-bold'>
            {t('heroTitle')}{' '}
            <span className='text-blue-500'>{t('heroTitleSpan')}</span>
          </h1>
          <p className='text-muted-foreground'>{t('heroDescription')}</p>
          <div className='flex gap-4'>
            <Link href={'/courses'} aria-label='course find'>
              <Button
                variant={'outline'}
                size={'lg'}
                rounded={'full'}
                aria-label='course find'
              >
                {t('findCourses')}
              </Button>
            </Link>
            <Link href={'/blogs'} aria-label='blogs'>
              <Button
                size={'lg'}
                rounded={'full'}
                aria-label='blogs'
                className='text-white'
              >
                {t('blogs')}
              </Button>
            </Link>
          </div>
        </div>

        <Image
          src={'/assets/hero.png'}
          alt='hero'
          width={520}
          height={520}
          sizes='(max-width:520px) 100vw, (max-width:520px) 50vw, 33vw'
          className='self-end object-cover h-auto w-full'
        />
      </div>

      <div className='w-full bg-secondary'>
        <Carousel
          opts={{ align: 'start', loop: true }}
          className='container mx-auto max-w-6xl w-full'
          plugins={[
            Autoplay({
              delay: 2000,
            }),
          ]}
        >
          <CarouselContent>
            {companies.map((Icon, index) => (
              <CarouselItem
                key={index}
                className='lg:basis-1/6 md:basis-1/4 basis-1/3'
              >
                <Icon className='h-24 w-full text-muted-foreground' />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </>
  )
}

export default Hero
