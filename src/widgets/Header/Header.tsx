import Image from 'next/image';

import logo from '@/public/images/logo.svg';

import classes from './Header.module.scss';

export const Header = () => {
  return (
    <section className={classes.header}>
      <Image
        className={classes.image}
        src={logo}
        alt=""
        width={338}
        height={78}
      />
    </section>
  );
};
