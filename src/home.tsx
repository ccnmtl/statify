import React from 'react';
import Phone from './images/phone.png';
import {Link} from 'react-router-dom';

interface SelectionWrapper {
    setSelected: React.Dispatch<React.SetStateAction<string>>
}

export const Home: React.FC<SelectionWrapper> = (
    {setSelected}: SelectionWrapper
) => {
    return (
        <section className='container'>
            <div id={'intro'} className={'p-4 p-md-5 rounded my-4 my-md-5'}>
                <div className={'row'}>
                    <div className={'col-md-8 py-md-5 mx-auto'}>
                        <h1>Introduction</h1>
                        <p>
                            Throughout the ages, music has been used as a way
                            of reflecting the fashion, culture, social and
                            cultural events of its time. When we listen to
                            songs from different genres, we are in a way
                            transporting ourselves to different places and
                            periods in history.
                        </p>
                        <p>
                            Our intuition might take us there when we close
                            our eyes to Spring by Vivaldi or when we dance to
                            Complete Control by The Clash, but is there a more
                            concrete way to define and differentiate different
                            music genres?
                        </p>
                        <p>
                            By using Statify, this Spotify data analysis tool,
                            what are some of the characteristics of a song
                            that we can use to assign it to one or another
                            genre?
                        </p>
                        <Link
                            to={'/descriptive/'}
                            className={'btn btn-primary btn-statify'}
                            onClick={() => setSelected('/descriptive/')}
                            data-cy={'statify-start'}
                            type={'submit'}
                        >
                            Good question. Let&apos;s Statify!
                        </Link>
                    </div>
                    <div className={
                        'col-8 col-sm-6 col-md-4 pt-4 py-md-5 mx-auto'}>
                        <img src={Phone}
                            alt={`A hand holding a phone with the spotify
                                logo. The image is made up shades of
                                green.`}
                            className={'img-fluid rounded'} />
                    </div>
                </div>
            </div>
        </section>
    );
};