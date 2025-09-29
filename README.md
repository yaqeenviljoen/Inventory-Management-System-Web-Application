<p align="center">
  <img src="docs/Logo.png" alt="Project Logo" width="200"/>
</p>

<h2 align="center"><b><span style='color:#A56CFF'>Baby</span><span style='color:#FF3F8C'>Bargains</span> <span style='color:#4A5BFF'>IMS</span></b></h2>
<p align="center">A MongoDB-based inventory tracker.</p>

## Authors
Yaqeen Viljoen

Razeen Brey

Adam Motala

# Quick Start Guide

## Getting Started
### System Architecture:
- This system is intended to be run in a Linux environment.
- Use WSL if running on Windows.
### Prerequisites:
- Install Docker
- In your Linux terminal...

```bash
# Update packages
sudo apt update && sudo apt upgrade -y
```
```bash
# Install Docker
sudo apt install -y docker.io docker-compose-v2
```

```bash
# Enable & start
sudo service docker start
```

```bash
# Allow running docker without sudo
sudo usermod -aG docker $USER
newgrp docker
```
Check it works:

```bash
docker --version
docker compose version
```

## Build and Run
- Extract the code.
- Navigate to project route `babybargains-ims`.
- In project root, execute the following:
```bash
docker compose up -d --build
```
- You should get confirmation of success:
```bash
✔ backend                               Built                                                                                                                                                                        0.0s 
 ✔ frontend                              Built                                                                                                                                                                        0.0s 
 ✔ scheduler                             Built                                                                                                                                                                        0.0s 
 ✔ Network babybargains-ims_default      Created                                                                                                                                                                      0.1s 
 ✔ Container babybargains-ims-mongo      Started                                                                                                                                                                     10.2s 
 ✔ Container babybargains-ims-scheduler  Started                                                                                                                                                                     10.5s 
 ✔ Container babybargains-ims-backend    Started                                                                                                                                                                     10.5s 
 ✔ Container babybargains-ims-frontend   Started                                                                                                                                                                     10.8s 
```
## Shut down
- To completely shut down the system and all its containers:
```bash
docker compose down
```

## Welcome to <span style='color:#A56CFF'>Baby</span><span style='color:#FF3F8C'>Bargains</span> <span style='color:#4A5BFF'>IMS</span>
- To view the application, visit:
  - `http://localhost:3000/`

### Dashboard
- You are greeted with a wide range of information, as defined below.
  - Quick Stats, Navigation, Recent Items
- A refresh button is provided to update the page info.

<p align="center">
  <img src="docs/manualPics/refreshData.png" alt="Project Logo" />
</p>

#### Quick Stats
- You are presented with the following quick stats:
  - Total Items
  - Suppliers
  - Employees
  - Inventory Value
  - Expired Items
  - Damaged Items
#### Navigation
- The Navigation menu provides 7 tiles with short descriptions of the options they direct you to.
- These correspond to the options in the top ribbon as indicated in the green square (see image below).
<p align="center">
  <img src="docs/manualPics/nav.png" alt="Project Logo" />
</p>

#### Recent Items
- This section of the dashboard shows you newly added items.
<p align="center">
  <img src="docs/manualPics/recent.png" alt="Project Logo" />
</p>

### Employees
- You can search for employees using their `emplID`.
<p align="center">
  <img src="docs/manualPics/empSearchG.png" alt="Project Logo" width=500/>
</p>
- If they do not exist, the following error is returned.
<p align="center">
  <img src="docs/manualPics/empSearchB.png" alt="Project Logo" width=500/>
</p>

### Products
- Displays all items in a card layout.
- Allows for quick deletes (with warning).
- Items are search-able by description (to search by any other parameter, `View Items` is provided).
- Items are added here as well.

<p align="center">
  <img src="docs/manualPics/products1.png" alt="Project Logo" width=500/>
</p>

<p align="center">
  <img src="docs/manualPics/products2.png" alt="Project Logo" width=500/>
</p>

### View Items
- A more advanced search for items.
- Set the filters with the `Filters & Search` bar.
- `Items Overview` lists the `Total Items`, `Total Cost Value` and` Total Sell Value` of the items that match the search filters.
- The search results can be exported to a `csv` file.

<p align="center">
  <img src="docs/manualPics/viewItems.png" alt="Project Logo" width=500/>
</p>

### Purchase Stock
- Suppliers are searchable by name.
- Search results are displayed in card layout.
<p align="center">
  <img src="docs/manualPics/purchaseStock.png" alt="Project Logo" width=500/>
</p>

- Select a card for more options.

<p align="center">
  <img src="docs/manualPics/ps2.png" alt="Project Logo" width=500/>
</p>

- Select items from the Supplier Catalogue.

<p align="center">
  <img src="docs/manualPics/ps3.png" alt="Project Logo" width=500/>
</p>

- Order summary is displayed, on Create Order, a confirmation warning is displayed.

### Transfer Stock
- You are presented with the option to select the source and target branches for the transfer.

<p align="center">
  <img src="docs/manualPics/ts1.png" alt="Project Logo" width=500/>
</p>

- Upon selection, the item list of the source branch is displayed.
- Additionally, you may search by item code or description.

<p align="center">
  <img src="docs/manualPics/ts2.png" alt="Project Logo" width=500/>
</p>

- Once an item is selected, the transfer details are displayed in the Target branch menu.

<p align="center">
  <img src="docs/manualPics/ts3.png" alt="Project Logo" width=/>
</p>

### Report Damaged

<p align="center">
  <img src="docs/manualPics/damage.png" alt="Project Logo" width=/>
</p>

- Items are searchable by code, description or class.
- Use the check box on the far right to mark as damaged.


### Stock Take

- Update the item quantity.
- Mark as completed.

<p align="center">
  <img src="docs/manualPics/st.png" alt="Project Logo" width=/>
</p>