import cn from 'classnames';
import { ReactNode } from 'react';

import { Header } from '@/src/widgets/Header/Header';

import Container from '../Container/Container';
import classes from './PageWrapper.module.scss';

export default function PageWrapper({
  children,
  className,
  containerClassName,
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section className={cn(classes.wrapper, className)}>
      <Header />
      <Container className={cn(classes.container, containerClassName)}>
        {children}
      </Container>
      <span className={classes.description}>
        ДОСТИГАЙТЕ БОЛЬШЕГО КАЖДЫЙ ДЕНЬ
      </span>
    </section>
  );
}
