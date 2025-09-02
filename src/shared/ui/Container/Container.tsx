import cn from 'classnames';
import Image from 'next/image';
import { HTMLAttributes } from 'react';

import mainImage from '@/public/images/mainImage.png';

import classes from './Container.module.scss';

const Container = ({ children, className }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={classes.container}>
      <Image
        src={mainImage}
        alt=""
        fill
        priority
        sizes="100vw"
        style={{
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />
      <div className={cn(classes.content, className)}>{children}</div>
    </div>
  );
};

export default Container;
