# Webshop

Een full-stack webshop gebouwd als portfolioproject, met een ASP.NET Core Web API als backend en Angular als frontend.

## Functionaliteit

- Producten bekijken en filteren op categorie
- Productdetailpagina
- Winkelwagen (blijft bewaard na herladen)
- Registreren, inloggen en uitloggen
- Bestellen met bezorgadres
- Gesimuleerde betaling (betaald of geannuleerd)
- Overzicht van eigen bestellingen

> **Let op:** betalingen zijn gesimuleerd. Er wordt geen geld afgeschreven. De flow (Pending → Paid/Cancelled, voorraad terugboeken bij annuleren) is zo opgezet dat een echte betaalprovider er later in past.

## Technieken

**Backend**
- ASP.NET Core Web API (.NET 11)
- Entity Framework Core met SQL Server
- ASP.NET Core Identity (cookie-authenticatie)
- Gelaagde architectuur: Domain, Application, Infrastructure, Api

**Frontend**
- Angular 22 met standalone components en signals
- Reactive forms
- SCSS

## Projectstructuur

```
Webshop/
├── src/
│   ├── Webshop.Domain/          # Entiteiten en enums
│   ├── Webshop.Application/     # Services, DTO's en interfaces
│   ├── Webshop.Infrastructure/  # EF Core, repositories, Identity
│   └── Webshop.Api/             # Controllers en configuratie
└── client/                      # Angular-frontend
```

## Lokaal starten

**Vereisten:** .NET 11 SDK, Node.js 24+, SQL Server LocalDB

1. Database aanmaken:
   ```bash
   dotnet tool install --global dotnet-ef
   dotnet ef database update -p src/Webshop.Infrastructure -s src/Webshop.Api
   ```

2. API starten:
   ```bash
   dotnet run --project src/Webshop.Api --launch-profile https
   ```

3. Frontend starten (in een tweede terminal):
   ```bash
   cd client
   npm install
   npm start
   ```

4. Open http://localhost:4200

De API-documentatie staat op https://localhost:7276/scalar.

In VS Code kun je ook alles tegelijk starten via **Run and Debug → Full stack**.