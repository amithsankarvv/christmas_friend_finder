///  js

"use strict";

const members = [];
const shufflingArray = [];

const addMemberBtn = document.querySelector(".add-member");
const showMemberBtn = document.querySelector(".show-member");
const shuffleBtn = document.querySelector(".shuffle-member");
const findFriendBtn = document.querySelector(".find");

const sectionOne = document.querySelector(".section-one");
const listSection = document.querySelector(".list-section");
const friendViewSection = document.querySelector(".friend-view-section");
const findSection = document.querySelector(".find-section");
const topSection = document.querySelector(".top-section");

const inputMember = document.querySelector(".each-member");
const findFriend = document.querySelector(".find-friend");

const memberList = document.querySelector(".member-list");
const finalView = document.querySelector(".final-view");

let myName;
let shuffledArray;
let match;

addMemberBtn.addEventListener("click", function () {
  // console.log(inputMember.value.length);
  if (inputMember.value.length) {
    members.push(inputMember.value.toUpperCase());
    shufflingArray.push(inputMember.value.toUpperCase());
    inputMember.value = "";
  }
  // console.log(members);
  // if(members.length > 1) {
  //     shuffle();
  // }
});

showMemberBtn.addEventListener("click", function () {
  // console.log(members);
  memberList.innerHTML = "";
  members.forEach((element) => {
    memberList.insertAdjacentHTML("beforeend", `<span>${element}</span>`);
  });
  if (members.length > 0) listSection.classList.toggle("hide");
});

shuffleBtn.addEventListener("click", shuffle);

findFriendBtn.addEventListener("click", function () {
  myName = findFriend.value.toUpperCase();
  // console.log(myName);
  findFriend.value = "";

  let found = members.findIndex((el) => {
    return el === myName;
  });
  // console.log(found);

  if (found !== -1) {
    // friendViewSection.classList.remove("hide");
    // console.log(members[found])
    // console.log(shuffledArray[found]);
    const html = `<span>${shuffledArray[found]} </span>`;
    // console.log(html);
    setTimeout(() => {
      friendViewSection.classList.remove("hide");
      finalView.insertAdjacentHTML("beforeend", html);
    }, 3000);

    setTimeout(() => {
      finalView.innerHTML = "";
      friendViewSection.classList.add("hide");
    }, 8000);
  } else {
    const html2 = `<span>${"You are not in the List"}</span>`;
    setTimeout(() => {
      friendViewSection.classList.remove("hide");
      finalView.insertAdjacentHTML("beforeend", html2);
    }, 3000);

    setTimeout(() => {
      finalView.innerHTML = "";
      friendViewSection.classList.add("hide");
    }, 8000);
  }
});

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }

  console.log(array);

  return array;
}

function positionCheck(arr1, arr2) {
  let result = false;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] === arr2[i]) {
      return true;
    } else {
      result = false;
    }
  }
  console.log(result);

  return result;
}

function shuffle() {
  if (members.length > 1) {
    shuffledArray = shuffleArray(shufflingArray);
    // console.log(shuffledArray, members);

    match = positionCheck(members, shuffledArray);
    // console.log(match);

    while (match) {
      shuffledArray = shuffleArray(shufflingArray);
      match = positionCheck(members, shuffledArray);
      // console.log(shuffledArray, members);
    }
    // console.log('Final result');
    // console.log(members)
    // console.log(shuffledArray)
    // topSection.classList.add("hide");
    findSection.classList.remove("hide");
  }
}
