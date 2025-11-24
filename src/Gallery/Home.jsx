import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './Home.css';

const Home = () => {
    const [user, setuser] = useState([]);
    const [index, setindex] = useState(1)

    const getdata = async () => {
        const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
        console.log(response.data);
        setuser(response.data);
    };

    useEffect(() => {
        getdata();
    }, [index])


    let PrintUserData = <h2 className='loading'>Loading....</h2>;
    if (user.length > 0) {
        PrintUserData = user.map((i, idx) => {
            return (
                <>

                    <a href={i.url} target='_blank'>
                        <div className="img-card" key={idx}>
                            <img className="pic" src={i.download_url} alt={i.author} />
                            <p className="author">{i.author}</p>
                        </div>
                    </a>
                </>
            )
        })
    }
    return (
        <>
            {/* <button className="btn" onClick={getdata}>Get Data</button> */}

            <div className="img-container">
                {/* {user.map((i, idx) => (
                    <div className="img-card" key={idx}>
                        <img className="pic" src={i.download_url} alt={i.author} />
                        <p className="author">{i.author}</p>
                    </div>
                ))} */}
                {PrintUserData}

            </div>
            <div className='navi-btn'>
                <button onClick={() => {
                    if (index > 1) {
                        setindex(index - 1)
                        setuser([])

                    }
                }}>
                    Prev
                </button>
                <h1>Page {index}</h1>
                <button onClick={() => {
                    setindex(index + 1)
                    setuser([])
                }}>
                    Next
                </button>
            </div>
        </>
    );
};

export default Home;
