import React from 'react';
import TodoInput from '../TodoInput/TodoInput';
import TodoList from '../TodoList/TodoList';

const Home = () => {
    return (
        <>
        <TodoInput></TodoInput>
        <TodoList  todos = {[]}></TodoList>
        </>
    );
};

export default Home;