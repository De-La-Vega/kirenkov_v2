import { Container } from '../../components/Container';
import { FollowMe } from '../../components/FollowMe';
import { Logo } from '../../components/Logo';
import { WriteToMe } from '../../components/WriteToMe';

export const Footer = () => (
    <footer className="bg-surface-1">
        <Container className="grid gap-x-[5%] gap-y-8 py-10 max-lg:justify-items-center max-lg:text-center lg:grid-cols-[repeat(3,30%)]">
            <Logo />
            <WriteToMe />
            <FollowMe listClassName="max-lg:justify-center" />
        </Container>
    </footer>
);
