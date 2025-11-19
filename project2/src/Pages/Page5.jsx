import React, {Component} from "react";

//global variables

let x=12;
const y=25.66;

let view=false;

let colors=["red","blue","green","black","white"]

let user =[
    {
        id:1,
        name:"karthik",
        emai:"karthik@gmail",
        phone:741995252,
        address:{
            city:"bengaluru"
        }
    },
    {
        id:2,
        name:"arun",
        emai:"arun@gmail",
        phone:789654123,
        address:{
            city:"delhi"
        }
    },
    {
        id:3,
        name:"ravi",
        emai:"ravi@gmail",
        phone:7852123,
        address:{
            city:"jaipur"
        }
    }
]

class Page5 extends Component{
    constructor(props){
        //property
        super(props)
        this.p=123.52;
        this.q=523.356
    }

    clickHandler(){
        alert("hi");
    }

    render(){
        //local
        let a=18;
        const b=99.99;

        return(
            <div>
                <h3>Variables and data binding class compnent</h3>
                <h4>x = {x}</h4>
                <h4>y= {y}</h4>
                <h4>sum={x+y}</h4>
                <hr />

                <h4>a = {a}</h4>
                <h4>b= {b}</h4>
                <h4>sum={a+b}</h4>
                <hr />


                <h4>p = {this.p}</h4>
                <h4>q= {this.q}</h4>
                {/* <h4>sum={p+q}</h4> */}
                <h4>sum={this.p +this.q}</h4>

                <hr />


                <h4>bollean={view ? <span>true</span> : <span>false</span> } </h4>

<hr />

                <div>
                    {
                        colors?.map(function(item,index){
                            return(
                                <p key={index}>{item}</p>
                            )
                        })
                    }
                </div>

                <hr />

                <div>
                    {
                        user?.map(function(item,index){
                           return(
                            <div key={index}>
                            <h2>name={item?.name}</h2>
                            <p>email={item.emai}</p>
                            <p>City={item.address.city}</p>
                            <hr />
                            </div>
                           )
                        })
                    }
                </div>

                <button onClick={this.clickHandler}>click me</button>
            </div>
        )
    }
}

export default Page5;