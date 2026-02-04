import React from "react";
import ReactDOM from "react-dom/client";

/**
 * 
 * Header
 * -logo
 * -Nav Items
 * 
 * Body
 * -Search
 * -RestaurantContainer
 *  -RestaurantCard
 *  -Image
 *  -Name of restaurant, img, cuisine, rating, delivery time
 * 
 * Footer
 * -copyright
 * -links
 * addresses
 * contact
 */

const Header = () =>{
    return (
        <div className="Header">
            <div className="logo-container">
                <img className="logo" src="https://imgs.search.brave.com/3c0x2Aq_GjDg02LKxUyiV-rNaj6tLsUbdU7ju1WftCY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDgv/NzcxLzU3NS9zbWFs/bC9mYXN0LWZvb2Qt/bG9nby13aXRoLWNy/ZWF0aXZlLWVsZW1l/bnQtc3R5bGUtcHJl/bWl1bS1wYXJ0LTMt/dmVjdG9yLmpwZw"/>
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}

const stylecard = {
    backgroundColor:"#f0f0f0"
}

const resList = [
  {
    data: {
      id: "res-101",
      resName: "McDonald's",
      cuisine: ["Fast Food", "Burgers"],
      rating: 4.0,
      deliveryTime: "22 mins",
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-102",
      resName: "Burger King",
      cuisine: ["Fast Food", "Burgers"],
      rating: 3.9,
      deliveryTime: "25 mins",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-103",
      resName: "KFC",
      cuisine: ["Fast Food", "Chicken"],
      rating: 4.1,
      deliveryTime: "20 mins",
      img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-104",
      resName: "Domino's Pizza",
      cuisine: ["Pizza", "Italian"],
      rating: 4.0,
      deliveryTime: "28 mins",
      img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-105",
      resName: "Pizza Hut",
      cuisine: ["Pizza", "Italian"],
      rating: 4.1,
      deliveryTime: "30 mins",
      img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-106",
      resName: "Starbucks",
      cuisine: ["Cafe", "Beverages"],
      rating: 4.3,
      deliveryTime: "15 mins",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-107",
      resName: "Subway",
      cuisine: ["Fast Food", "Sandwich"],
      rating: 3.8,
      deliveryTime: "18 mins",
      img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-108",
      resName: "Taco Bell",
      cuisine: ["Mexican", "Fast Food"],
      rating: 4.0,
      deliveryTime: "24 mins",
      img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-109",
      resName: "Dunkin'",
      cuisine: ["Cafe", "Donuts"],
      rating: 4.2,
      deliveryTime: "17 mins",
      img: "https://images.unsplash.com/photo-1557803104844-74d440642117?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-110",
      resName: "Wendy's",
      cuisine: ["Fast Food", "Burgers"],
      rating: 3.9,
      deliveryTime: "23 mins",
      img: "https://images.unsplash.com/photo-1606623814075-e51df1bdc82f?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-111",
      resName: "Chipotle",
      cuisine: ["Mexican", "Bowls"],
      rating: 4.4,
      deliveryTime: "19 mins",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-112",
      resName: "Panera Bread",
      cuisine: ["Cafe", "Sandwiches"],
      rating: 4.2,
      deliveryTime: "16 mins",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-113",
      resName: "Chick-fil-A",
      cuisine: ["Fast Food", "Chicken"],
      rating: 4.5,
      deliveryTime: "18 mins",
      img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-114",
      resName: "Popeyes",
      cuisine: ["Fast Food", "Chicken"],
      rating: 4.0,
      deliveryTime: "21 mins",
      img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-115",
      resName: "In-N-Out",
      cuisine: ["Fast Food", "Burgers"],
      rating: 4.6,
      deliveryTime: "12 mins",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-116",
      resName: "Thai Express",
      cuisine: ["Thai", "Asian"],
      rating: 4.3,
      deliveryTime: "26 mins",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-117",
      resName: "Olive Garden",
      cuisine: ["Italian", "Fine Dining"],
      rating: 4.2,
      deliveryTime: "35 mins",
      img: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-118",
      resName: "Sushi Bar",
      cuisine: ["Japanese", "Sushi"],
      rating: 4.5,
      deliveryTime: "32 mins",
      img: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-119",
      resName: "Shake Shack",
      cuisine: ["Fast Food", "Burgers"],
      rating: 4.3,
      deliveryTime: "20 mins",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop"
    }
  },
  {
    data: {
      id: "res-120",
      resName: "Cheesecake Factory",
      cuisine: ["American", "Desserts"],
      rating: 4.4,
      deliveryTime: "38 mins",
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop"
    }
  }
];



const RestaurantCard = (props) => {
    const {resData} = props;
   // const {resName, cuisine} = props;
    return (
        <div className="res-card" style = {stylecard}>
            <img className="res-logo" alt="res-logo" src={resData.data.img}/>
            <h3>{resData.data.resName}</h3>
            <p>{resData.data.cuisine.join(", ")}</p>
            <p>Rating: {resData.data.rating}</p>
            <p>Delivery: {resData.data.deliveryTime}</p>
        </div>
    )
}

const Body = () => {
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="res-container">
                {
                resList.map(restaurant => (<RestaurantCard key={restaurant.data.id} resData={restaurant}/>))
                }
            </div>
        </div>
    )
}


const AppLayout = () => {return(
    <div className="app"> 
    <Header/>
    <Body/> 
    </div>
)}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>);