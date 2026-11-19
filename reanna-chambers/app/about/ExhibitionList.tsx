'use client'
export default function ExhibitionList(){
    return (
        <>
         <h2 className="white-text italic white-text-glow" style={{marginBottom: '50px'}}>
            <i>Exhibitions</i>
            {/* <span className="aalt">A</span>
            <span style={{textDecoration: 'underline'}}>RT</span>&nbsp; 
            <span className="aalt">E</span>
            <span style={{textDecoration: 'underline'}}>XHIBITIONS</span> */}
        </h2>
        
        <div id="artExhibitionsList">
            <p className="white-text-glow palace-regular italic"><i>January 2025 | Fiberworkshop &quot;Your Paradise&quot; at Kaimana Beach Hotel | Waikiki, HI</i></p>
            <p className="white-text-glow palace-regular italic"><i>January 2024 | Fiberworkshop &quot;A Core Memory&quot; at Kaimana Beach Hotel | Waikiki, HI</i></p>
            <p className="white-text-glow palace-regular italic"><i>June 2019 | Girl Group Show at Treehouse | Kaka&apos;ako, HI</i></p>
            <p className="white-text-glow palace-regular italic"><i>May 2019 | Analog Sunshine Recorders at Single Double | Chinatown, HI</i></p>
            <p className="white-text-glow palace-regular italic"><i>January 2019 | Untitled group show at Morning Glass | Manoa, HI</i></p>
            <p className="white-text-glow palace-regular italic"><i>December 2018 | Analog Sunshine Recorders at Aupuni Space | Kaka&apos;ako, HI</i></p>
            <p className="white-text-glow palace-regular italic"><i>October 2018 |  Local Colors Gallery at Hawaiian Airlines |  Honolulu, HI.</i></p>
            <p className="white-text-glow palace-regular italic"><i>July 2018 | Group show &quot;Days Off.&quot; at Aupuni Space | Kaka&apos;ako, HI</i></p>
            <p className="white-text-glow palace-regular italic"><i>February 2018 | Untitled first solo show at Bethel Union |  Chinatown, HI</i></p>
        </div>
        <style jsx>{`
            #artExhibitionsList p { padding-bottom: 10px!important;}

        `}</style>
        </>
    )
}