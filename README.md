
# TypeScript for BackEnd

## Download Express and TypeScript

```command
npm init -y
```

### Its create package.json file

Then change type to "module" and install express and typescript


```command
npm install express
npm install -D typescript tsx @types/node @types/express
```

Create tsconfig.json file

```command
npx tsc --init
```

replace tsconfig file to this code

```tsconfig.json
{

"compilerOptions": {

"target": "es6",

"module": "NodeNext",

"moduleResolution": "NodeNext",

  

"rootDir": "./src",

"outDir": "./dist",

  

"strict": true,

"esModuleInterop": true,

"skipLibCheck": true

},

"include": ["src"]

}
```

now create your src folder and under src app.ts and server.ts file.

In req, res use 'Request, Response' form express

in Request it take total 4 parameter
```typescript

Request<
  Params,
  ResBody,
  ReqBody,
  ReqQuery
>

Request<
  params,      → {}
  response,    → {}
  request body → UserBody
>
```


in you want to req.params.id then user Request<Userparams,{},UserBody > and when you don't use or request 'id' then use like this Request<{},{},UserBody>

### User src/types folder to user interface in differente file


```
src/
├── controllers/
│   └── auth.controller.ts
├── models/
│   └── auth.model.ts
└── types/
    └── auth.types.ts
```

```typescript

// src/types/auth.types.ts

export interface UserParams {

id: string;

}

  

export interface UserBody {

username: string;

password: string;

email: string;

}

  

export interface UpdateUserBody {

username?: string;

password?: string;

email?: string;

}

```

By default, Mongoose returns the **old document**.
```typescript
const user = await User.findOneAndUpdate(
  { _id: id },
  {
    username,
    email,
    password,
  },
);

```
so new document

```typescript
const user = await User.findOneAndUpdate(
  { _id: id },
  {
    username,
    email,
    password,
  },
  { new: true }
);
```

use this 

```typescript
{ new: true }
```

## gitignore file for Typescript

```gitignore
# Dependencies
node_modules/
jspm_packages/
web_modules/

# Production Build Output
dist/
build/
out/
lib/

# TypeScript Specific
*.tsbuildinfo
tsconfig.tsbuildinfo

# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
pnpm-debug.log*

# Testing & Coverage
coverage/
.nyc_output/

# Environment Variables & Secrets
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
*.pem

# IDEs and Editors
.idea/
.vscode/
*.suo
*.ntvs*
*.njsproj
*.sln
*.swp

# OS Files
.DS_Store
Thumbs.db



```

