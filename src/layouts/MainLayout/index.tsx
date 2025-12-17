import MyRoutes from '../../routes';
import FooterSection from '../../sections/FooterSection';
import HeaderSection from '../../sections/HeaderSection';

const MainLayout = () => {
    return (
        <>
            <HeaderSection />
            <MyRoutes>
            </MyRoutes>
            <FooterSection />
        </>
    )
}

export default MainLayout