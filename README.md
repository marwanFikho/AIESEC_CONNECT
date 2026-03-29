**Welcome to your local SQLite project** 

**About**

This project contains everything you need to run your app locally.

**Edit the code in your local development environment**

**Prerequisites:** 

1. Clone the repository using the project's Git URL 
2. Navigate to the project directory
3. Install dependencies: `npm install`
4. Ensure these CSV files exist in the project root:
	- `ContactPerson_export.csv`
	- `Opportunity_export.csv`
	- `Reward_export.csv`

Run the app: `npm run dev`

This command starts:
- React frontend on `http://localhost:5173`
- Express + SQLite API on `http://localhost:3001`

On first run, the API will:
- Create `data/app.db`
- Create tables from files in `entities/`
- Import ContactPerson, Opportunity, and Reward from the three CSV files

**Notes**

- Current integration is read-only from SQLite.
- No Base44 credentials are required.

