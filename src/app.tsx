import React, { useCallback, useEffect, useState } from 'react';
import { init } from '@sentry/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Nav } from './nav';
import { DescriptiveStats} from './modules/descriptiveStats';
import { Home} from './home';
import { InferentialStats} from './modules/inferentialStats';
import { ComparingGenres} from './modules/comparingGenres';
import { ConfidenceIntervals } from './modules/confidenceIntervals';
import { Glossary } from './glossary';
import { Footer } from './footer';
import ReactGA from 'react-ga4';
import { About } from './about';
import { Store, Genres, createSeedString } from './common';
import { NotFound } from './notFound';


if (process.env.NODE_ENV === 'production') {
    init({
        dsn: 'https://ad0efe61f65143d6b66e7b1a643988fb@o46310.ingest.sentry.io/4505127209992192'
    });
}

ReactGA.initialize('G-TKVQP6RR12', {
    gtagOptions: {anonymizeIp: true},
    testMode:
        typeof process !== 'undefined' && process.env.NODE_ENV === 'test'
});

// Routes are declared with a trailing slash; accept '/about' as '/about/'
const GENRES_URL = 'https://s3.amazonaws.com/statify.stage.ctl.columbia.edu/' +
    'public/trackDataByGenre.json';

const normalizePath = (path: string) =>
    path.endsWith('/') ? path : path + '/';

export const App: React.FC = () => {
    const location = useLocation();
    const [store, setStore] =
        useState<Store>(() => ({seed: createSeedString()} as Store));
    const [selected, setSelected] = useState(
        normalizePath(location.pathname));
    const [genres, setGenres] = useState<Genres | null>(null);
    const [genresError, setGenresError] = useState<boolean>(false);

    // Keep the nav highlight and analytics in step with the URL, including
    // browser back/forward navigation.
    useEffect(() => {
        setSelected(normalizePath(location.pathname));
        ReactGA.send({
            hitType: 'pageview',
            page: location.pathname + location.search
        });
    }, [location.pathname, location.search]);

    const loadGenres = useCallback(() => {
        setGenresError(false);
        fetch(GENRES_URL)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json() as Promise<Genres>;
            })
            .then(data => setGenres(data))
            .catch(error => {
                console.error('Error fetching genre data:', error);
                setGenresError(true);
            });
    }, []);

    useEffect(() => {
        loadGenres();
    }, [loadGenres]);

    const moduleProps = {
        store, setStore, genres, genresError, retryGenres: loadGenres};

    return (
        <>
            <Nav {...{selected, setSelected}}/>

            <Routes>
                <Route path='*' element={<NotFound />} />
                <Route path='/' element={<Home {...{setSelected}}/>} />
                <Route path='/about/' element={<About />} />
                <Route path='/descriptive/'
                    element={<DescriptiveStats
                        {...moduleProps} />} />
                <Route path='/inferential/'
                    element={<InferentialStats
                        {...moduleProps} />} />
                <Route path='/comparative/'
                    element={<ComparingGenres
                        {...moduleProps} />} />
                <Route path='/confidence/'
                    element={<ConfidenceIntervals
                        {...moduleProps} />} />
                <Route path='/glossary/'
                    element={<Glossary />} />
            </Routes>

            <Footer {...{selected, setSelected}}/>
        </>
    );
};
