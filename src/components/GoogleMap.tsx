function GoogleMap() {
    return (
        <div className="overflow-hidden rounded-2xl border border-border">

            <div className="aspect-[4/3] w-full md:aspect-[16/10]">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0530815192074!2d106.61830289999999!3d-6.256738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fb56b25975f9%3A0x50c7d605ba8542f5!2sMultimedia%20Nusantara%20University!5e0!3m2!1sen!2sid!4v1785832966161!5m2!1sen!2sid"
                    className="h-full w-full"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>

        </div>
    );
}

export default GoogleMap;