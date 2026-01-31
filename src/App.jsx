import React, { Component } from 'react';
import { APIURL, callApi } from './lib';
import './App.css';

const IMGURL = import.meta.env.BASE_URL;

class App extends Component {
  constructor() {
    super();
    this.state = {
      data: [],
      showpopup: false,
      userdata: null
    };

    this.getData = this.getData.bind(this);
    this.showUserInfo = this.showUserInfo.bind(this);
    this.closeUserInfo = this.closeUserInfo.bind(this);
  }

  componentDidMount() {
    callApi("GET", APIURL, "", this.getData);
  }

  getData(res) {
    this.setState({ data: res });
  }

  showUserInfo(user) {
    this.setState({ showpopup: true, userdata: user });
  }

  closeUserInfo() {
    this.setState({ showpopup: false, userdata: null });
  }

  render() {
    const { data, showpopup, userdata } = this.state;

    return (
      <div className='app'>
        <div className='header'>View Users</div>

        <div className='section'>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {data.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>
                    <img
                      src={IMGURL + "profile.jpeg"}
                      alt=""
                      onClick={() => this.showUserInfo(user)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='footer'>Copyright © 2026</div>

        {showpopup && userdata && (
          <div className='overlay'>
            <div className='popup'>
              <button onClick={this.closeUserInfo}>X</button>

              <p><span>ID</span><span>{userdata.id}</span></p>
              <p><span>Name</span><span>{userdata.name}</span></p>
              <p><span>Username</span><span>{userdata.username}</span></p>
              <p><span>Email</span><span>{userdata.email}</span></p>
              <p>
                <span>Address</span>
                <span>
                  {userdata.address.street},
                  {userdata.address.city} - {userdata.address.zipcode}
                </span>
              </p>
              <p><span>Phone</span><span>{userdata.phone}</span></p>
              <p><span>Website</span><span>{userdata.website}</span></p>
              <p>
                <span>Company</span>
                <span>
                  {userdata.company.name},
                  {userdata.company.catchPhrase},
                  {userdata.company.bs}
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default App;
