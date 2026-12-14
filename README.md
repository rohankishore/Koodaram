# Koodaram

Koodaram is an open source platform for discovering and sharing hostel and college information. No login or sign-up required. Just browse and contribute freely!

- **Website:** [koodaram.vercel.app](https://koodaram.vercel.app)
- **Data Repository:** [github.com/koodaram/data](https://github.com/koodaram/data)

Contributions are welcome! See the data repo for how to add or update listings.

---

# The data pipeline (in very short)
Well, I didn't use firebase/supabase or any other postgresql stuff since I wanted it to be really simple and open. The whole hostel data incl the images are stored in the data repo linked above. 

The app accesses them using the GitHub web endpoint (doesn't use any APIs), and parse the json to get the required infos incl the image files. 

**Open Source. No accounts. No tracking. Just information.**
